import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Editor from "@monaco-editor/react";
import { useAuth } from "../context/AuthContext";
import problems from "../data/problems.js";

function Problems() {
  const navigate = useNavigate();
  const { token } = useAuth();

  const [selected, setSelected] = useState(null);

  // 🧠 Editor code
  const [code, setCode] = useState("");

  // 🧠 AI Hint states
  const [hint, setHint] = useState("");
  const [hinting, setHinting] = useState(false);

  /* =========================================================
     🔹 GET AI HINT (STREAMING)
  ========================================================= */
  const getAIHint = async () => {
    if (!selected) return;

    setHinting(true);
    setHint("");

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/interview/start`,
        {
          method: "POST",
          headers: {
            Authorization: "Bearer " + token,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            description: selected.description,
            code,
          }),
        },
      );

      // ❗ safety check
      if (!response.body) throw new Error("No response body");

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

            // ✅ streaming UI update
            setHint((prev) => prev + word);
          }
        }
      }
    } catch (err) {
      console.error("Hint error:", err);
    } finally {
      setHinting(false);
    }
  };

  return (
    <div>
      <h2>Coding Problems</h2>

      <button onClick={() => navigate("/dashboard")}>Back to Dashboard</button>

      {/* =========================
          PROBLEM LIST
      ========================= */}
      {!selected ? (
        <div>
          {problems.map((problem) => (
            <div
              key={problem.id}
              onClick={() => {
                setSelected(problem);
                setCode(problem.starterCode);
                setHint(""); // reset hint
              }}
              style={{
                border: "1px solid gray",
                margin: "10px",
                padding: "10px",
                cursor: "pointer",
              }}
            >
              <h3>{problem.title}</h3>
              <p>Difficulty: {problem.difficulty}</p>
              <p>Category: {problem.category}</p>
            </div>
          ))}
        </div>
      ) : (
        /* =========================
            PROBLEM DETAIL VIEW
        ========================= */
        <div>
          <button onClick={() => setSelected(null)}>← Back to Problems</button>

          <h3>{selected.title}</h3>

          <p>
            <strong>Difficulty:</strong> {selected.difficulty}
          </p>

          <p>
            <strong>Category:</strong> {selected.category}
          </p>

          <p>
            <strong>Description:</strong> {selected.description}
          </p>

          <p>
            <strong>Example:</strong> {selected.examples}
          </p>

          {/* =========================
              CODE EDITOR
          ========================= */}
          <Editor
            height="400px"
            language="javascript"
            value={code}
            onChange={(value) => setCode(value || "")}
            theme="vs-dark"
            options={{
              fontSize: 14,
              minimap: { enabled: false },
            }}
          />

          {/* =========================
              AI HINT BUTTON
          ========================= */}
          <button
            onClick={getAIHint}
            disabled={hinting}
            style={{ marginTop: "10px" }}
          >
            {hinting ? "Getting hint..." : "Get AI Hint"}
          </button>

          {/* =========================
              HINT DISPLAY
          ========================= */}
          {hint && (
            <div style={{ marginTop: "10px" }}>
              <h4>💡 Hint:</h4>
              <p>{hint}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default Problems;
