import { useState } from "react";
import { useAuth } from "../context/AuthContext";

function Interview() {
  const { token } = useAuth();

  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [role, setRole] = useState("Frontend");

  // 🔹 Start Interview (Get Question)
  const startInterview = async () => {
    if (!token) {
      alert("Please login first");
      return;
    }

    setLoading(true);
    setQuestion("");
    setAnswer("");
    setFeedback(null);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/interview/start`,
        {
          method: "POST",
          headers: {
            Authorization: "Bearer " + token,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ role }),
        },
      );

      if (!response.ok) {
        throw new Error("Failed to fetch question");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split("\n");

        for (const line of lines) {
          if (line.startsWith("data: ") && line !== "data: [DONE]") {
            const word = line.replace("data: ", "");
            setQuestion((prev) => prev + word);
          }
        }
      }
    } catch (err) {
      console.error("Error:", err);
      alert("Something went wrong while generating question");
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Submit Answer (Get Feedback)
  const handleSubmit = async () => {
    if (!answer.trim()) {
      alert("Answer cannot be empty");
      return;
    }

    setSubmitting(true);
    setFeedback(null);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/interview/submit`,
        {
          method: "POST",
          headers: {
            Authorization: "Bearer " + token,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ question, answer, role }),
        },
      );

      if (!response.ok) {
        throw new Error("Failed to submit answer");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      let fullResponse = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split("\n");

        for (const line of lines) {
          if (line.startsWith("data: ") && line !== "data: [DONE]") {
            const word = line.replace("data: ", "");
            fullResponse += word;
          }
        }
      }

      // ✅ FIX — clean markdown before parsing
      // WHY: AI sometimes wraps JSON in ```json ```
      const cleaned = fullResponse
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();

      const parsed = JSON.parse(cleaned);

      setFeedback(parsed);
    } catch (err) {
      console.error("Error:", err);
      alert("Something went wrong while submitting answer");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <h2>Mock Interview</h2>

      <div>
        <p>Select your interview role:</p>
        {["Frontend", "Backend", "DSA", "System Design"].map((r) => (
          <button
            key={r}
            onClick={() => setRole(r)}
            style={{
              marginRight: "8px",
              fontWeight: role === r ? "bold" : "normal",
              border: role === r ? "2px solid white" : "1px solid gray",
            }}
          >
            {r}
          </button>
        ))}
        <p>Selected: {role}</p>
      </div>

      <button onClick={startInterview} disabled={loading}>
        {loading ? "Generating question..." : "Start Interview"}
      </button>

      {question && (
        <div>
          <h3>Question:</h3>
          <p>{question}</p>

          <textarea
            rows={6}
            placeholder="Type your answer here..."
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            disabled={submitting}
          />

          <br />

          <button onClick={handleSubmit} disabled={submitting}>
            {submitting ? "Evaluating..." : "Submit Answer"}
          </button>

          {feedback && (
            <div>
              <h3>Feedback:</h3>
              <p>
                <strong>Score:</strong> {feedback.score}/10
              </p>
              <p>
                <strong>Strengths:</strong> {feedback.strengths}
              </p>
              <p>
                <strong>Weaknesses:</strong> {feedback.weaknesses}
              </p>
              <p>
                <strong>Model Answer:</strong> {feedback.modelAnswer}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default Interview;
