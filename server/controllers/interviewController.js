
import Groq from "groq-sdk";
import Interview from "../models/Interview.js";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

/* =========================================================
   🔹 START INTERVIEW (OPTIMIZED PROMPT 🔥)
========================================================= */
export const startInterview = async (req, res) => {
  try {
    const { role = "Frontend" } = req.body || {};

    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");
    res.flushHeaders?.();

    const stream = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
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
    });

    for await (const chunk of stream) {
      const text = chunk.choices?.[0]?.delta?.content || "";
      if (text) res.write(`data: ${text}\n\n`);
    }

    res.write("data: [DONE]\n\n");
    res.end();
  } catch (error) {
    console.error("Interview error:", error);

    if (!res.headersSent) {
      res.status(500).json({
        message: "Server error",
        error: error.message,
      });
    }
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

    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");
    res.flushHeaders?.();

    const stream = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      stream: true,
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
    });

    let fullFeedback = "";

    for await (const chunk of stream) {
      const word = chunk.choices?.[0]?.delta?.content || "";

      if (word) {
        res.write(`data: ${word}\n\n`);
        fullFeedback += word;
      }
    }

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
    console.error("Submit error:", error);

    if (!res.headersSent) {
      res.status(500).json({
        message: "Server error",
        error: error.message,
      });
    }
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

    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");
    res.flushHeaders?.();

    const stream = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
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
    });

    for await (const chunk of stream) {
      const text = chunk.choices?.[0]?.delta?.content || "";
      if (text) res.write(`data: ${text}\n\n`);
    }

    res.write("data: [DONE]\n\n");
    res.end();
  } catch (error) {
    console.error("Hint error:", error);

    if (!res.headersSent) {
      res.status(500).json({
        message: "Server error",
        error: error.message,
      });
    }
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

