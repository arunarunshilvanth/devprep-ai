import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function History() {
  const { token } = useAuth();
  const navigate = useNavigate();
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(null);
  const [filter, setFilter] = useState("all");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/interview/history`,
          { headers: { Authorization: "Bearer " + token } },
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

  const parseFeedback = (interview) => {
    try {
      return JSON.parse(interview.feedback);
    } catch {
      return { raw: interview.feedback };
    }
  };

  const getScoreColor = (score) => {
    if (score >= 8)
      return {
        color: "#22d3a5",
        bg: "rgba(34,211,165,0.1)",
        border: "rgba(34,211,165,0.25)",
      };
    if (score >= 5)
      return {
        color: "#f59e0b",
        bg: "rgba(245,158,11,0.1)",
        border: "rgba(245,158,11,0.25)",
      };
    return {
      color: "#f87171",
      bg: "rgba(248,113,113,0.1)",
      border: "rgba(248,113,113,0.25)",
    };
  };

  const getScoreLabel = (score) => {
    if (score >= 8) return "Excellent";
    if (score >= 5) return "Good";
    return "Needs Work";
  };

  const filtered = interviews.filter((iv) => {
    const f = parseFeedback(iv);
    if (filter === "all") return true;
    if (filter === "excellent") return f.score >= 8;
    if (filter === "good") return f.score >= 5 && f.score < 8;
    if (filter === "needswork") return f.score < 5;
    return true;
  });

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        :root {
          --bg:      #060810;
          --surface: #0d1117;
          --card:    #111827;
          --border:  rgba(255,255,255,0.07);
          --accent:  #00e5ff;
          --accent2: #7c3aed;
          --text:    #e2e8f0;
          --muted:   rgba(226,232,240,0.4);
          --green:   #22d3a5;
          --amber:   #f59e0b;
          --red:     #f87171;
        }

        .hy-root {
          font-family: 'DM Sans', sans-serif;
          background: var(--bg);
          color: var(--text);
          min-height: 100vh;
          position: relative;
          overflow-x: hidden;
        }

        /* BG */
        .hy-bg { position: fixed; inset: 0; pointer-events: none; z-index: 0; }
        .hy-blob {
          position: absolute; border-radius: 50%; filter: blur(120px); opacity: 0.14;
          animation: hyBlob 16s ease-in-out infinite alternate;
        }
        .hy-blob-1 { width: 600px; height: 600px; background: var(--accent2); top: -200px; left: -150px; }
        .hy-blob-2 { width: 400px; height: 400px; background: var(--accent); bottom: -100px; right: -100px; animation-delay: -7s; }
        @keyframes hyBlob {
          0%   { transform: scale(1) translate(0,0); }
          100% { transform: scale(1.1) translate(25px,30px); }
        }
        .hy-grid {
          position: fixed; inset: 0; pointer-events: none; z-index: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.018) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.018) 1px, transparent 1px);
          background-size: 44px 44px;
        }

        /* ── NAVBAR ── */
        .hy-nav {
          position: sticky; top: 0; z-index: 100;
          display: flex; align-items: center; justify-content: space-between;
          padding: 0 40px; height: 64px;
          background: rgba(6,8,16,0.8);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--border);
        }
        .hy-nav-brand {
          font-family: 'Syne', sans-serif;
          font-size: 20px; font-weight: 800;
          display: flex; align-items: center; gap: 10px;
        }
        .hy-nav-icon {
          width: 32px; height: 32px;
          background: linear-gradient(135deg, var(--accent), var(--accent2));
          border-radius: 8px;
          display: flex; align-items: center; justify-content: center; font-size: 15px;
        }
        .hy-nav-title {
          background: linear-gradient(90deg, var(--accent), #a78bfa);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
        }
        .hy-back-btn {
          display: flex; align-items: center; gap: 8px;
          padding: 8px 18px;
          background: rgba(255,255,255,0.04);
          border: 1px solid var(--border);
          border-radius: 10px;
          color: var(--muted);
          font-family: 'DM Sans', sans-serif;
          font-size: 13px; font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
          min-height: 40px;
          touch-action: manipulation;
        }
        .hy-back-btn:hover {
          background: rgba(255,255,255,0.08);
          color: var(--text);
          transform: translateX(-2px);
        }

        /* ── MAIN ── */
        .hy-main {
          position: relative; z-index: 1;
          max-width: 900px; margin: 0 auto;
          padding: 44px 28px 80px;
        }

        /* ── HEADER ── */
        .hy-header {
          margin-bottom: 36px;
          animation: hyFadeUp 0.7s cubic-bezier(0.16,1,0.3,1) both;
        }
        .hy-eyebrow {
          font-family: 'Syne', sans-serif;
          font-size: 11px; font-weight: 600;
          letter-spacing: 0.16em; text-transform: uppercase;
          color: var(--accent); margin-bottom: 10px;
        }
        .hy-title {
          font-family: 'Syne', sans-serif;
          font-size: 36px; font-weight: 800;
          letter-spacing: -0.03em; line-height: 1.1;
        }
        .hy-title span {
          background: linear-gradient(90deg, var(--accent), #a78bfa);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
        }
        .hy-subtitle { font-size: 14px; color: var(--muted); margin-top: 8px; }

        /* ── FILTER BAR ── */
        .hy-filter-bar {
          display: flex; align-items: center; gap: 8px;
          margin-bottom: 28px;
          flex-wrap: wrap;
          animation: hyFadeUp 0.7s 0.08s cubic-bezier(0.16,1,0.3,1) both;
        }
        .hy-filter-btn {
          padding: 7px 14px;
          border-radius: 99px;
          border: 1px solid var(--border);
          background: transparent;
          color: var(--muted);
          font-family: 'DM Sans', sans-serif;
          font-size: 12px; font-weight: 500;
          cursor: pointer; letter-spacing: 0.03em;
          transition: all 0.2s;
          min-height: 36px;
          touch-action: manipulation;
          white-space: nowrap;
        }
        .hy-filter-btn:hover { background: rgba(255,255,255,0.06); color: var(--text); }
        .hy-filter-btn.active {
          background: rgba(0,229,255,0.1);
          border-color: rgba(0,229,255,0.35);
          color: var(--accent);
        }
        .hy-count-badge {
          margin-left: auto;
          font-size: 12px; color: var(--muted);
          background: var(--card);
          border: 1px solid var(--border);
          padding: 5px 12px; border-radius: 99px;
          white-space: nowrap;
        }

        /* ── SKELETON ── */
        .hy-skeleton-card {
          background: var(--card);
          border: 1px solid var(--border);
          border-radius: 16px;
          padding: 24px;
          margin-bottom: 12px;
        }
        .hy-skel {
          border-radius: 6px;
          background: linear-gradient(90deg,
            rgba(255,255,255,0.04) 25%,
            rgba(255,255,255,0.08) 50%,
            rgba(255,255,255,0.04) 75%);
          background-size: 200% 100%;
          animation: hySkel 1.4s infinite;
        }
        @keyframes hySkel { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }

        /* ── EMPTY STATE ── */
        .hy-empty {
          text-align: center; padding: 80px 20px;
          animation: hyFadeUp 0.7s cubic-bezier(0.16,1,0.3,1) both;
        }
        .hy-empty-icon {
          font-size: 56px; margin-bottom: 20px;
          display: block;
          animation: hyFloat 3s ease-in-out infinite;
        }
        @keyframes hyFloat {
          0%, 100% { transform: translateY(0); }
          50%       { transform: translateY(-8px); }
        }
        .hy-empty-title {
          font-family: 'Syne', sans-serif;
          font-size: 22px; font-weight: 700; margin-bottom: 10px;
        }
        .hy-empty-sub { font-size: 14px; color: var(--muted); margin-bottom: 28px; }
        .hy-cta-btn {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 12px 28px;
          background: linear-gradient(135deg, #7c5bff, #00c8ff);
          border: none; border-radius: 12px;
          color: #fff;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px; font-weight: 500;
          cursor: pointer;
          box-shadow: 0 8px 28px rgba(124,91,255,0.35);
          transition: transform 0.2s, box-shadow 0.2s;
          min-height: 48px;
          touch-action: manipulation;
        }
        .hy-cta-btn:hover { transform: translateY(-2px); box-shadow: 0 14px 36px rgba(124,91,255,0.45); }

        /* ── INTERVIEW CARD ── */
        .hy-card {
          background: var(--card);
          border: 1px solid var(--border);
          border-radius: 18px;
          margin-bottom: 12px;
          overflow: hidden;
          transition: border-color 0.25s, box-shadow 0.25s;
          animation: hyFadeUp 0.6s cubic-bezier(0.16,1,0.3,1) both;
        }
        .hy-card:hover { border-color: rgba(255,255,255,0.12); box-shadow: 0 12px 40px rgba(0,0,0,0.35); }

        /* Card header row */
        .hy-card-header {
          display: flex; align-items: center; gap: 16px;
          padding: 20px 24px;
          cursor: pointer;
          user-select: none;
        }

        .hy-score-pill {
          display: flex; flex-direction: column; align-items: center; justify-content: center;
          width: 52px; height: 52px; border-radius: 14px;
          flex-shrink: 0;
          font-family: 'Syne', sans-serif; font-weight: 800; font-size: 18px;
          border: 1px solid;
          line-height: 1;
        }
        .hy-score-pill-sub { font-size: 9px; font-weight: 500; opacity: 0.7; margin-top: 2px; font-family: 'DM Sans', sans-serif; }

        .hy-card-meta { flex: 1; min-width: 0; }
        .hy-card-question {
          font-size: 14px; font-weight: 500;
          white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
          margin-bottom: 5px; color: var(--text);
        }
        .hy-card-tags { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
        .hy-tag {
          font-size: 11px; color: var(--muted);
          background: rgba(255,255,255,0.05);
          border: 1px solid var(--border);
          padding: 2px 8px; border-radius: 99px;
          letter-spacing: 0.02em;
          white-space: nowrap;
        }

        .hy-card-right { display: flex; align-items: center; gap: 12px; flex-shrink: 0; }
        .hy-score-label {
          font-size: 11px; font-weight: 600; letter-spacing: 0.06em;
          padding: 3px 10px; border-radius: 99px; border: 1px solid;
          white-space: nowrap;
        }
        .hy-chevron {
          color: var(--muted); font-size: 18px;
          transition: transform 0.3s;
        }
        .hy-chevron.open { transform: rotate(180deg); }

        /* Card body (expanded) */
        .hy-card-body {
          border-top: 1px solid var(--border);
          padding: 24px;
          display: grid; grid-template-columns: 1fr 1fr; gap: 16px;
          animation: hyBodyIn 0.3s cubic-bezier(0.16,1,0.3,1);
        }
        @keyframes hyBodyIn {
          from { opacity: 0; transform: translateY(-8px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .hy-info-block {
          background: rgba(255,255,255,0.03);
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 16px;
        }
        .hy-info-block.full { grid-column: 1 / -1; }
        .hy-info-label {
          font-size: 10px; font-weight: 600; letter-spacing: 0.14em;
          text-transform: uppercase; color: var(--muted);
          margin-bottom: 8px;
          display: flex; align-items: center; gap: 6px;
        }
        .hy-info-text {
          font-size: 13px; line-height: 1.65; color: var(--text);
        }

        /* Score bar inside expanded */
        .hy-score-bar-wrap { margin-top: 10px; }
        .hy-score-bar-track {
          height: 6px; background: rgba(255,255,255,0.07); border-radius: 99px; overflow: hidden;
        }
        .hy-score-bar-fill {
          height: 100%; border-radius: 99px;
          transition: width 0.9s cubic-bezier(0.34,1.56,0.64,1);
        }
        .hy-score-num {
          font-family: 'Syne', sans-serif;
          font-size: 28px; font-weight: 800;
          line-height: 1; margin-bottom: 6px;
        }

        /* ── ANIMATIONS ── */
        @keyframes hyFadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* ══════════════════════════════
           MOBILE RESPONSIVE STYLES
        ══════════════════════════════ */

        /* Tablet (≤768px) */
        @media (max-width: 768px) {
          .hy-nav { padding: 0 20px; }

          .hy-main { padding: 28px 16px 60px; }

          .hy-title { font-size: 28px; }

          /* Filter bar: scrollable row on tablet */
          .hy-filter-bar {
            flex-wrap: nowrap;
            overflow-x: auto;
            -webkit-overflow-scrolling: touch;
            padding-bottom: 4px;
            scrollbar-width: none;
          }
          .hy-filter-bar::-webkit-scrollbar { display: none; }

          /* Count badge stays visible but pushed to new row */
          .hy-count-badge {
            margin-left: 0;
            flex-shrink: 0;
          }

          /* Card body: single column on tablet */
          .hy-card-body {
            grid-template-columns: 1fr;
            padding: 16px;
            gap: 12px;
          }
          .hy-info-block.full { grid-column: 1; }
        }

        /* Mobile (≤480px) */
        @media (max-width: 480px) {
          .hy-nav { padding: 0 14px; height: 56px; }
          .hy-nav-brand { font-size: 17px; }
          .hy-nav-icon { width: 28px; height: 28px; font-size: 13px; }
          .hy-back-btn {
            padding: 6px 12px;
            font-size: 12px;
          }

          .hy-main { padding: 20px 12px 60px; }

          .hy-title { font-size: 24px; }
          .hy-subtitle { font-size: 13px; }

          /* Card header: tighter on mobile */
          .hy-card-header {
            padding: 14px 14px;
            gap: 12px;
          }

          /* Score pill slightly smaller */
          .hy-score-pill {
            width: 44px; height: 44px;
            border-radius: 12px;
            font-size: 16px;
          }

          .hy-card-question { font-size: 13px; }

          /* Hide score label badge on very small screens to avoid overflow */
          .hy-score-label { display: none; }

          /* Card body single col, less padding */
          .hy-card-body {
            padding: 12px;
            gap: 10px;
          }

          .hy-info-text { font-size: 12px; }

          .hy-score-num { font-size: 24px; }

          /* Empty state */
          .hy-empty { padding: 60px 16px; }
          .hy-empty-icon { font-size: 44px; }
          .hy-empty-title { font-size: 18px; }
          .hy-cta-btn { width: 100%; justify-content: center; }
        }
      `}</style>

      <div className="hy-root">
        {/* BG */}
        <div className="hy-bg">
          <div className="hy-blob hy-blob-1" />
          <div className="hy-blob hy-blob-2" />
        </div>
        <div className="hy-grid" />

        {/* NAVBAR */}
        <nav className="hy-nav">
          <div className="hy-nav-brand">
            <div className="hy-nav-icon">⚡</div>
            <span className="hy-nav-title">DevPrep AI</span>
          </div>
          <button
            className="hy-back-btn"
            onClick={() => navigate("/dashboard")}
          >
            ← Dashboard
          </button>
        </nav>

        {/* MAIN */}
        <main className="hy-main">
          {/* HEADER */}
          <div className="hy-header">
            <div className="hy-eyebrow">Your Journey</div>
            <h1 className="hy-title">
              Interview <span>History</span>
            </h1>
            <p className="hy-subtitle">
              Review your past sessions, scores, and AI feedback
            </p>
          </div>

          {/* FILTER */}
          {!loading && interviews.length > 0 && (
            <div className="hy-filter-bar">
              {[
                { key: "all", label: "All" },
                { key: "excellent", label: "🏆 Excellent (8+)" },
                { key: "good", label: "✅ Good (5–7)" },
                { key: "needswork", label: "⚡ Needs Work (<5)" },
              ].map((f) => (
                <button
                  key={f.key}
                  className={`hy-filter-btn${filter === f.key ? " active" : ""}`}
                  onClick={() => setFilter(f.key)}
                >
                  {f.label}
                </button>
              ))}
              <div className="hy-count-badge">
                {filtered.length} session{filtered.length !== 1 ? "s" : ""}
              </div>
            </div>
          )}

          {/* LOADING SKELETONS */}
          {loading &&
            [1, 2, 3].map((i) => (
              <div
                className="hy-skeleton-card"
                key={i}
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
                  <div
                    className="hy-skel"
                    style={{
                      width: 52,
                      height: 52,
                      borderRadius: 14,
                      flexShrink: 0,
                    }}
                  />
                  <div style={{ flex: 1 }}>
                    <div
                      className="hy-skel"
                      style={{ height: 14, width: "70%", marginBottom: 8 }}
                    />
                    <div
                      className="hy-skel"
                      style={{ height: 11, width: "35%" }}
                    />
                  </div>
                </div>
              </div>
            ))}

          {/* EMPTY STATE */}
          {!loading && interviews.length === 0 && (
            <div className="hy-empty">
              <span className="hy-empty-icon">🎤</span>
              <div className="hy-empty-title">No interviews yet</div>
              <div className="hy-empty-sub">
                Complete your first mock interview to see your history and AI
                feedback here.
              </div>
              <button
                className="hy-cta-btn"
                onClick={() => navigate("/interview")}
              >
                🎯 Start First Interview
              </button>
            </div>
          )}

          {/* CARDS */}
          {!loading &&
            filtered.map((interview, idx) => {
              const f = parseFeedback(interview);
              const isOpen = expanded === interview._id;
              const sc = getScoreColor(f.score);
              const label = getScoreLabel(f.score);
              const date = new Date(interview.createdAt).toLocaleDateString(
                [],
                {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                },
              );

              return (
                <div
                  className="hy-card"
                  key={interview._id}
                  style={{
                    animationDelay: `${idx * 0.05}s`,
                    borderColor: isOpen ? "rgba(255,255,255,0.13)" : "",
                  }}
                >
                  {/* HEADER ROW */}
                  <div
                    className="hy-card-header"
                    onClick={() => setExpanded(isOpen ? null : interview._id)}
                  >
                    {/* Score pill */}
                    <div
                      className="hy-score-pill"
                      style={{
                        color: sc.color,
                        background: sc.bg,
                        borderColor: sc.border,
                      }}
                    >
                      {f.score ?? "–"}
                      <span className="hy-score-pill-sub">/10</span>
                    </div>

                    {/* Meta */}
                    <div className="hy-card-meta">
                      <div className="hy-card-question">
                        {interview.question}
                      </div>
                      <div className="hy-card-tags">
                        <span className="hy-tag">📅 {date}</span>
                        {f.raw ? (
                          <span className="hy-tag">Legacy</span>
                        ) : (
                          <span className="hy-tag">AI Feedback</span>
                        )}
                      </div>
                    </div>

                    {/* Right */}
                    <div className="hy-card-right">
                      <span
                        className="hy-score-label"
                        style={{
                          color: sc.color,
                          borderColor: sc.border,
                          background: sc.bg,
                        }}
                      >
                        {label}
                      </span>
                      <span className={`hy-chevron${isOpen ? " open" : ""}`}>
                        ⌄
                      </span>
                    </div>
                  </div>

                  {/* EXPANDED BODY */}
                  {isOpen && (
                    <div className="hy-card-body">
                      {/* Question */}
                      <div className="hy-info-block full">
                        <div className="hy-info-label">❓ Question</div>
                        <div className="hy-info-text">{interview.question}</div>
                      </div>

                      {/* Your Answer */}
                      <div className="hy-info-block full">
                        <div className="hy-info-label">💬 Your Answer</div>
                        <div className="hy-info-text">{interview.answer}</div>
                      </div>

                      {f.raw ? (
                        <div className="hy-info-block full">
                          <div className="hy-info-label">📝 Feedback</div>
                          <div className="hy-info-text">{f.raw}</div>
                        </div>
                      ) : (
                        <>
                          {/* Score breakdown */}
                          <div className="hy-info-block">
                            <div className="hy-info-label">🎯 Score</div>
                            <div
                              className="hy-score-num"
                              style={{ color: sc.color }}
                            >
                              {f.score}
                              <span
                                style={{
                                  fontSize: 14,
                                  opacity: 0.5,
                                  fontWeight: 400,
                                }}
                              >
                                /10
                              </span>
                            </div>
                            <div className="hy-score-bar-wrap">
                              <div className="hy-score-bar-track">
                                <div
                                  className="hy-score-bar-fill"
                                  style={{
                                    width: `${(f.score / 10) * 100}%`,
                                    background: sc.color,
                                  }}
                                />
                              </div>
                            </div>
                          </div>

                          {/* Strengths */}
                          <div className="hy-info-block">
                            <div
                              className="hy-info-label"
                              style={{ color: "var(--green)" }}
                            >
                              ✅ Strengths
                            </div>
                            <div className="hy-info-text">{f.strengths}</div>
                          </div>

                          {/* Weaknesses */}
                          <div className="hy-info-block">
                            <div
                              className="hy-info-label"
                              style={{ color: "var(--amber)" }}
                            >
                              ⚡ Weaknesses
                            </div>
                            <div className="hy-info-text">{f.weaknesses}</div>
                          </div>

                          {/* Model Answer */}
                          <div
                            className="hy-info-block"
                            style={{
                              borderColor: "rgba(0,229,255,0.15)",
                              background: "rgba(0,229,255,0.04)",
                            }}
                          >
                            <div
                              className="hy-info-label"
                              style={{ color: "var(--accent)" }}
                            >
                              ⭐ Model Answer
                            </div>
                            <div className="hy-info-text">{f.modelAnswer}</div>
                          </div>
                        </>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
        </main>
      </div>
    </>
  );
}

export default History;
