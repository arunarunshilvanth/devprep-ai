import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

function Dashboard() {
  const { user, logout, token } = useAuth();
  const navigate = useNavigate();
  // WHY: stores stats fetched from backend
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // WHY: fetch stats as soon as dashboard loads
    const fetchStats = async () => {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/interview/stats`,
          {
            headers: {
              // WHY: protected route needs JWT token
              Authorization: "Bearer " + token,
            },
          },
        );
        const data = await response.json();
        setStats(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div>
      <h1>Welcome, {user?.username}!</h1>
      <p>You are logged in as {user?.email}</p>

      {/* WHY: show stats only after they load */}
      {loading ? (
        <p>Loading stats...</p>
      ) : (
        stats && (
          <div>
            <h2>Your Stats</h2>
            <div>
              <p>
                <strong>Total Interviews:</strong> {stats.totalInterviews}
              </p>
              <p>
                <strong>Average Score:</strong> {stats.averageScore}/10
              </p>
              <p>
                <strong>Best Score:</strong> {stats.bestScore}/10
              </p>
              <p>
                <strong>This Week:</strong> {stats.thisWeek} interviews
              </p>
            </div>
          </div>
        )
      )}

      <button onClick={() => navigate("/interview")}>Start Interview</button>
      <button onClick={() => navigate("/history")}>View History</button>
      <button onClick={() => navigate("/problems")}>Practice Problems</button>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}

export default Dashboard;
