import { useState } from "react";
import { useAuth } from "../context/AuthContext";

function CodingAssistant() {
  // WHY: controls whether chat window is open or closed
  const [isOpen, setIsOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);
  const { token } = useAuth();

  const askQuestion = async () => {
    if (!question.trim()) return;

    setLoading(true);
    setResponse("");

    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/api/interview/start`,
        {
          method: "POST",
          headers: {
            Authorization: "Bearer " + token,
            "Content-Type": "application/json",
          },
          // WHY: we send the question as description, empty code since
          // user might ask general coding questions not tied to a problem
          body: JSON.stringify({
            description: question,
            code: "",
          }),
        },
      );

      const reader = res.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split("\n");

        for (const line of lines) {
          if (line.startsWith("data: ") && line !== "data: [DONE]") {
            const word = line.replace("data: ", "");
            setResponse((prev) => prev + word);
          }
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* WHY: fixed position keeps it on screen regardless of scrolling */}
      <div
        style={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
          zIndex: 1000,
        }}
      >
        {/* WHY: chat window only renders when isOpen is true */}
        {isOpen && (
          <div
            style={{
              width: "320px",
              background: "#1e1e1e",
              border: "1px solid #444",
              borderRadius: "12px",
              padding: "16px",
              marginBottom: "10px",
              boxShadow: "0 4px 20px rgba(0,0,0,0.5)",
            }}
          >
            <h4 style={{ margin: "0 0 10px 0", color: "white" }}>
              💻 Coding Assistant
            </h4>

            <textarea
              rows={3}
              placeholder="Ask any coding question..."
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              style={{
                width: "100%",
                background: "#2d2d2d",
                color: "white",
                border: "1px solid #555",
                borderRadius: "8px",
                padding: "8px",
                resize: "none",
              }}
            />

            <button
              onClick={askQuestion}
              disabled={loading}
              style={{
                marginTop: "8px",
                width: "100%",
                padding: "8px",
                background: "#4f46e5",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
              }}
            >
              {loading ? "Thinking..." : "Ask AI"}
            </button>

            {/* WHY: show response as it streams in */}
            {response && (
              <div
                style={{
                  marginTop: "10px",
                  padding: "10px",
                  background: "#2d2d2d",
                  borderRadius: "8px",
                  color: "#e0e0e0",
                  fontSize: "14px",
                  maxHeight: "200px",
                  overflowY: "auto",
                }}
              >
                {response}
              </div>
            )}
          </div>
        )}

        {/* WHY: floating button toggles the chat window */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          style={{
            width: "56px",
            height: "56px",
            borderRadius: "50%",
            background: "#4f46e5",
            color: "white",
            border: "none",
            fontSize: "24px",
            cursor: "pointer",
            boxShadow: "0 4px 12px rgba(79,70,229,0.5)",
            display: "block",
            marginLeft: "auto",
          }}
        >
          {isOpen ? "✕" : "💬"}
        </button>
      </div>
    </>
  );
}

export default CodingAssistant;
