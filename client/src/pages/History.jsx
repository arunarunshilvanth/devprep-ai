import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function History() {
  const { token } = useAuth();
  const navigate = useNavigate();
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // WHY: fetch history as soon as the page loads
    const fetchHistory = async () => {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/interview/history`,
          {
            headers: {
              Authorization: "Bearer " + token,
            },
          },
        );
        const data = await response.json();
        setInterviews(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  if (loading) return <p>Loading history...</p>;

  return (
    <div>
      <h2>Interview History</h2>
      <button onClick={() => navigate("/dashboard")}>Back to Dashboard</button>

      {interviews.length === 0 ? (
        <p>No interviews yet. Start your first interview!</p>
      ) : (
        interviews.map((interview) => (
          <div
            key={interview._id}
            style={{
              border: "1px solid gray",
              margin: "10px",
              padding: "10px",
            }}
          >
            <p>
              <strong>Date:</strong>{" "}
              {new Date(interview.createdAt).toLocaleDateString()}
            </p>
            <p>
              <strong>Question:</strong> {interview.question}
            </p>
            <p>
              <strong>Your Answer:</strong> {interview.answer}
            </p>
            <p>
              {/* WHY: feedback is stored as JSON string in MongoDB
    we must parse it before accessing individual fields */}
              {(() => {
                try {
                  const f = JSON.parse(interview.feedback);
                  return (
                    <div>
                      <p>
                        <strong>Score:</strong> {f.score}/10
                      </p>
                      <p>
                        <strong>Strengths:</strong> {f.strengths}
                      </p>
                      <p>
                        <strong>Weaknesses:</strong> {f.weaknesses}
                      </p>
                      <p>
                        <strong>Model Answer:</strong> {f.modelAnswer}
                      </p>
                    </div>
                  );
                } catch {
                  // WHY: old interviews have plain text feedback not JSON
                  // we fall back to displaying raw text so nothing crashes
                  return (
                    <p>
                      <strong>Feedback:</strong> {interview.feedback}
                    </p>
                  );
                }
              })()}
            </p>
          </div>
        ))
      )}
    </div>
  );
}

export default History;
