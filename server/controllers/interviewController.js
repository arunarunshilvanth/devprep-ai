
import Groq from "groq-sdk";
import Interview from "../models/Interview.js";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
  timeout: 30000,
  maxRetries: 0,
});

const AI_MODEL = process.env.GROQ_MODEL || "openai/gpt-oss-20b";

function beginStream(res) {
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");
  res.flushHeaders?.();
}

function writeText(res, text) {
  // Preserve newlines as multiple data lines within a single SSE event.
  res.write(text.split(/\r\n|\r|\n/).map(line => `data: ${line}\n`).join("") + "\n");
}

function failStream(res, error, operation) {
  console.error(operation, error.status ?? "", error.message);
  if (res.headersSent) {
    // An incomplete stream must not look like a successful response.
    res.destroy();
  } else {
    res.status(502).json({ message: "AI service is temporarily unavailable. Please try again." });
  }
}

/* =========================================================
   🔹 START INTERVIEW (OPTIMIZED PROMPT 🔥)
========================================================= */
export const startInterview = async (req, res) => {
  try {
    const { role = "Frontend" } = req.body || {};

    const stream = await groq.chat.completions.create({
      model: AI_MODEL,
      reasoning_effort: "low",
      max_completion_tokens: 2048,
      stream: true,
      messages: [
        {
          role: "system",
          // WHY: static prompt → better caching → lower cost
          content: `You are a technical interviewer.
Ask ONE clear technical question based on the role provided.
Ask only the question, nothing else.`,
        },
        {
          role: "user",
          // WHY: dynamic data goes here
          content: `Start the interview for a ${role} developer`,
        },
      ],
    }, { signal: AbortSignal.timeout(30000) });
    beginStream(res);

    for await (const chunk of stream) {
      const text = chunk.choices?.[0]?.delta?.content || "";
      if (text) writeText(res, text);
    }

    res.write("data: [DONE]\n\n");
    res.end();
  } catch (error) {
    failStream(res, error, "Interview error:");
  }
};

/* =========================================================
   🔹 SUBMIT ANSWER (VALIDATION + JSON RESPONSE)
========================================================= */
export const submitAnswer = async (req, res) => {
  try {
    const { question, answer, role } = req.body || {};

    // ✅ VALIDATION 1
    if (!question || !answer) {
      return res.status(400).json({
        message: "Question and answer are required",
      });
    }

    // ✅ VALIDATION 2
    if (answer.length > 5000) {
      return res.status(400).json({
        message: "Answer is too long. Maximum 5000 characters allowed.",
      });
    }

    const stream = await groq.chat.completions.create({
      model: AI_MODEL,
      reasoning_effort: "low",
      max_completion_tokens: 2048,
      stream: true,
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content: `You are a technical interview evaluator.

Return ONLY valid JSON:
{
  "score": <1-10>,
  "strengths": "...",
  "weaknesses": "...",
  "modelAnswer": "..."
}`,
        },
        {
          role: "user",
          content: `Role: ${role || "General"}
Question: ${question}

Candidate Answer: ${answer}`,
        },
      ],
    }, { signal: AbortSignal.timeout(30000) });
    beginStream(res);

    let fullFeedback = "";

    for await (const chunk of stream) {
      const word = chunk.choices?.[0]?.delta?.content || "";

      if (word) {
        writeText(res, word);
        fullFeedback += word;
      }
    }

    const parsed = JSON.parse(fullFeedback.replace(/```json|```/g, "").trim());
    if (!Number.isFinite(parsed.score) || parsed.score < 1 || parsed.score > 10 ||
        !["strengths", "weaknesses", "modelAnswer"].every(key => typeof parsed[key] === "string")) {
      throw new Error("Invalid AI feedback");
    }
    fullFeedback = JSON.stringify(parsed);

    await Interview.create({
      userId: req.user?._id,
      role: role || "General",
      question,
      answer,
      feedback: fullFeedback,
    });

    res.write("data: [DONE]\n\n");
    res.end();
  } catch (error) {
    failStream(res, error, "Submit error:");
  }
};

/* =========================================================
   🔹 GET HISTORY
========================================================= */
export const getHistory = async (req, res) => {
  try {
    const interviews = await Interview.find({
      userId: req.user._id,
    }).sort({ createdAt: -1 });

    res.status(200).json(interviews);
  } catch (error) {
    console.error("History error:", error);

    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

/* =========================================================
   🔹 GET HINT
========================================================= */
export const getHint = async (req, res) => {
  try {
    const { description, code } = req.body || {};

    if (!description) {
      return res.status(400).json({
        message: "Problem description is required",
      });
    }

    const stream = await groq.chat.completions.create({
      model: AI_MODEL,
      reasoning_effort: "low",
      max_completion_tokens: 2048,
      stream: true,
      messages: [
        {
          role: "system",
          content: `You are a coding mentor.
Give a short helpful hint (not full solution).`,
        },
        {
          role: "user",
          content: `Problem: ${description}

Code:
${code || "No code provided"}`,
        },
      ],
    }, { signal: AbortSignal.timeout(30000) });
    beginStream(res);

    for await (const chunk of stream) {
      const text = chunk.choices?.[0]?.delta?.content || "";
      if (text) writeText(res, text);
    }

    res.write("data: [DONE]\n\n");
    res.end();
  } catch (error) {
    failStream(res, error, "Hint error:");
  }
};

/* =========================================================
   🔹 GET STATS
========================================================= */
export const getStats = async (req, res) => {
  try {
    const interviews = await Interview.find({
      userId: req.user._id,
    });

    if (interviews.length === 0) {
      return res.status(200).json({
        totalInterviews: 0,
        averageScore: 0,
        bestScore: 0,
        thisWeek: 0,
      });
    }

    const totalInterviews = interviews.length;

    const scores = interviews
      .map((interview) => {
        try {
          const feedback = JSON.parse(interview.feedback);
          return feedback.score;
        } catch {
          return null;
        }
      })
      .filter((score) => score !== null);

    const averageScore =
      scores.length > 0
        ? Number(
            (
              scores.reduce((a, b) => a + b, 0) / scores.length
            ).toFixed(1)
          )
        : 0;

    const bestScore =
      scores.length > 0 ? Math.max(...scores) : 0;

    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

    const thisWeek = interviews.filter(
      (interview) =>
        new Date(interview.createdAt) > oneWeekAgo
    ).length;

    res.status(200).json({
      totalInterviews,
      averageScore,
      bestScore,
      thisWeek,
    });
  } catch (error) {
    console.error("Stats error:", error);

    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

