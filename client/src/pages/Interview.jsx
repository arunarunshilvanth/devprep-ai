import { useState, useEffect, useRef } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const ROLES = [
  {
    id: "Frontend",
    icon: "🎨",
    desc: "React, CSS, JS",
    color: "#f472b6",
    glow: "#f472b688",
  },
  {
    id: "Backend",
    icon: "⚙️",
    desc: "Node, APIs, DBs",
    color: "#34d399",
    glow: "#34d39988",
  },
  {
    id: "DSA",
    icon: "🧠",
    desc: "Algorithms",
    color: "#60a5fa",
    glow: "#60a5fa88",
  },
  {
    id: "System Design",
    icon: "🏗️",
    desc: "Architecture",
    color: "#fbbf24",
    glow: "#fbbf2488",
  },
];

const Orb = ({ style }) => (
  <div
    style={{
      position: "absolute",
      borderRadius: "50%",
      filter: "blur(80px)",
      pointerEvents: "none",
      ...style,
    }}
  />
);

const FloatingParticle = ({ delay, left, size }) => (
  <div
    style={{
      position: "absolute",
      left: `${left}%`,
      bottom: "-10px",
      width: `${size}px`,
      height: `${size}px`,
      borderRadius: "50%",
      background: "rgba(139,92,246,0.4)",
      animation: `floatUp ${6 + delay}s ease-in infinite`,
      animationDelay: `${delay}s`,
      pointerEvents: "none",
    }}
  />
);

function Interview() {
  const { token } = useAuth();
  const navigate = useNavigate();
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [role, setRole] = useState("Frontend");
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [menuOpen, setMenuOpen] = useState(false);
  const containerRef = useRef(null);

  const selectedRole = ROLES.find((r) => r.id === role);

  useEffect(() => {
    const handleMouseMove = (e) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const startInterview = async () => {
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
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const lines = decoder.decode(value).split("\n");
        for (const line of lines)
          if (line.startsWith("data: ") && line !== "data: [DONE]")
            setQuestion((prev) => prev + line.replace("data: ", ""));
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    if (!answer.trim()) return;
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
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let full = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const lines = decoder.decode(value).split("\n");
        for (const line of lines)
          if (line.startsWith("data: ") && line !== "data: [DONE]")
            full += line.replace("data: ", "");
      }
      const parsed = JSON.parse(full.replace(/```json|```/g, "").trim());
      setFeedback(parsed);
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const scoreColor = (s) =>
    s >= 8 ? "#34d399" : s >= 5 ? "#fbbf24" : "#f87171";
  const scoreLabel = (s) =>
    s >= 8 ? "Excellent" : s >= 5 ? "Good" : "Needs Work";

  return (
    <div
      ref={containerRef}
      style={{
        minHeight: "100vh",
        background: "#05050f",
        color: "#e2e8f0",
        fontFamily: "'Syne', 'DM Sans', sans-serif",
        overflow: "hidden",
        position: "relative",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        @keyframes floatUp { 0% { transform: translateY(0) scale(1); opacity: 0.6; } 100% { transform: translateY(-100vh) scale(0.2); opacity: 0; } }
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes fadeSlideUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fadeSlideIn { from { opacity: 0; transform: translateX(-16px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
        @keyframes shimmer { 0% { background-position: -200% center; } 100% { background-position: 200% center; } }
        @keyframes scoreReveal { from { transform: scale(0.5) rotate(-10deg); opacity: 0; } to { transform: scale(1) rotate(0deg); opacity: 1; } }
        @keyframes float { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-8px); } }
        @keyframes orbPulse { 0%, 100% { transform: scale(1); opacity: 0.6; } 50% { transform: scale(1.15); opacity: 0.9; } }

        textarea:focus { border-color: rgba(139,92,246,0.6) !important; box-shadow: 0 0 0 3px rgba(139,92,246,0.15) !important; outline: none !important; }
        textarea::placeholder { color: rgba(148,163,184,0.35); font-style: italic; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(139,92,246,0.4); border-radius: 3px; }

        .iv-nav-btn:hover { background: rgba(139,92,246,0.2) !important; border-color: rgba(139,92,246,0.5) !important; transform: translateY(-1px); }
        .role-card:hover { transform: translateY(-6px) scale(1.02) !important; }

        /* ── Hamburger ── */
        .iv-hamburger {
          display: none;
          flex-direction: column;
          gap: 5px;
          background: transparent;
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 10px;
          padding: 10px;
          cursor: pointer;
        }
        .iv-hamburger span {
          display: block; width: 20px; height: 2px;
          background: #e2e8f0; border-radius: 2px; transition: all 0.3s;
        }

        /* Mobile drawer */
        .iv-mobile-nav {
          display: none;
          position: fixed;
          top: 64px; left: 0; right: 0;
          background: rgba(5,5,15,0.98);
          backdrop-filter: blur(24px);
          border-bottom: 1px solid rgba(139,92,246,0.15);
          padding: 12px;
          flex-direction: column;
          gap: 8px;
          z-index: 99;
        }
        .iv-mobile-nav.open { display: flex; }
        .iv-mobile-nav-btn {
          padding: 12px 16px;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 12px;
          color: #94a3b8;
          font-size: 14px; font-weight: 500;
          cursor: pointer; text-align: left;
          font-family: 'DM Sans', sans-serif;
          transition: background 0.2s;
        }
        .iv-mobile-nav-btn:hover { background: rgba(139,92,246,0.15); color: #e2e8f0; }

        /* ── RESPONSIVE ── */

        /* Tablet: 2×2 role grid */
        @media (max-width: 700px) {
          .iv-role-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .iv-desktop-nav { display: none !important; }
          .iv-hamburger { display: flex !important; }
        }

        /* Mobile */
        @media (max-width: 480px) {
          .iv-main { padding: 1.5rem 1rem !important; }
          .iv-nav { padding: 0 1rem !important; }

          /* Header: stack icon+title */
          .iv-header-row { flex-direction: column !important; align-items: flex-start !important; gap: 0.5rem !important; }
          .iv-header-subtitle { padding-left: 0 !important; margin-top: 0.4rem !important; }

          /* Role card: smaller padding */
          .iv-role-selector { padding: 1.2rem !important; }
          .iv-role-grid { gap: 0.5rem !important; }
          .role-card { padding: 0.9rem 0.3rem !important; }

          /* Feedback header: stack score below title */
          .iv-feedback-header { flex-direction: column !important; align-items: flex-start !important; gap: 1rem !important; }
          .iv-score-badge { align-self: center !important; }

          /* Textarea font */
          textarea { font-size: 16px !important; }
        }
      `}</style>

      {/* Cursor glow */}
      <div
        style={{
          position: "fixed",
          width: "400px",
          height: "400px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(139,92,246,0.07) 0%, transparent 70%)",
          left: mousePos.x - 200,
          top: mousePos.y - 200,
          pointerEvents: "none",
          zIndex: 0,
          transition: "left 0.1s ease, top 0.1s ease",
        }}
      />

      {/* Background orbs */}
      <Orb
        style={{
          width: 500,
          height: 500,
          background: "rgba(124,58,237,0.15)",
          top: -150,
          left: -100,
          animation: "orbPulse 8s ease-in-out infinite",
        }}
      />
      <Orb
        style={{
          width: 400,
          height: 400,
          background: "rgba(6,182,212,0.1)",
          bottom: 100,
          right: -100,
          animation: "orbPulse 10s ease-in-out infinite 2s",
        }}
      />
      <Orb
        style={{
          width: 300,
          height: 300,
          background: `${selectedRole?.glow || "rgba(139,92,246,0.1)"}`,
          top: "40%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          transition: "background 0.6s ease",
          animation: "orbPulse 6s ease-in-out infinite 1s",
        }}
      />

      {/* Floating particles */}
      {[...Array(8)].map((_, i) => (
        <FloatingParticle
          key={i}
          delay={i * 0.8}
          left={10 + i * 11}
          size={3 + (i % 3) * 2}
        />
      ))}

      {/* Grid overlay */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          backgroundImage: `linear-gradient(rgba(139,92,246,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.04) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* ── NAVBAR ── */}
      <nav
        className="iv-nav"
        style={{
          background: "rgba(5,5,15,0.7)",
          backdropFilter: "blur(24px)",
          borderBottom: "1px solid rgba(139,92,246,0.12)",
          padding: "0 2rem",
          height: "64px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          position: "sticky",
          top: 0,
          zIndex: 100,
        }}
      >
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: "10px",
              background: "linear-gradient(135deg, #7c3aed, #06b6d4)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "1rem",
              boxShadow: "0 0 20px rgba(124,58,237,0.5)",
            }}
          >
            ⚡
          </div>
          <span
            style={{
              fontSize: "1.25rem",
              fontWeight: 800,
              background:
                "linear-gradient(135deg, #fff 0%, #a78bfa 60%, #06b6d4 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              letterSpacing: "-0.5px",
              fontFamily: "'Syne', sans-serif",
            }}
          >
            DevPrep AI
          </span>
        </div>

        {/* Desktop nav links */}
        <div
          className="iv-desktop-nav"
          style={{ display: "flex", gap: "0.4rem", alignItems: "center" }}
        >
          {["Dashboard", "History", "Problems"].map((p) => (
            <button
              key={p}
              className="iv-nav-btn"
              onClick={() => navigate("/" + p.toLowerCase())}
              style={{
                background: "transparent",
                border: "1px solid rgba(255,255,255,0.07)",
                color: "#94a3b8",
                padding: "0.45rem 1.1rem",
                borderRadius: "10px",
                cursor: "pointer",
                fontSize: "0.82rem",
                fontWeight: 500,
                fontFamily: "'DM Sans', sans-serif",
                letterSpacing: "0.02em",
                transition: "all 0.2s ease",
              }}
            >
              {p}
            </button>
          ))}
        </div>

        {/* Hamburger */}
        <button
          className="iv-hamburger"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <span
            style={{
              transform: menuOpen
                ? "rotate(45deg) translate(5px, 5px)"
                : "none",
            }}
          />
          <span style={{ opacity: menuOpen ? 0 : 1 }} />
          <span
            style={{
              transform: menuOpen
                ? "rotate(-45deg) translate(5px, -5px)"
                : "none",
            }}
          />
        </button>
      </nav>

      {/* Mobile drawer */}
      <div className={`iv-mobile-nav ${menuOpen ? "open" : ""}`}>
        {["Dashboard", "History", "Problems"].map((p) => (
          <button
            key={p}
            className="iv-mobile-nav-btn"
            onClick={() => {
              navigate("/" + p.toLowerCase());
              setMenuOpen(false);
            }}
          >
            {p}
          </button>
        ))}
      </div>

      {/* ── MAIN CONTENT ── */}
      <div
        className="iv-main"
        style={{
          maxWidth: "860px",
          margin: "0 auto",
          padding: "2.5rem 1.5rem",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* HEADER */}
        <div
          style={{
            marginBottom: "2.5rem",
            animation: "fadeSlideUp 0.6s ease both",
          }}
        >
          <div
            className="iv-header-row"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              marginBottom: "0.6rem",
            }}
          >
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: "14px",
                background:
                  "linear-gradient(135deg, rgba(124,58,237,0.3), rgba(6,182,212,0.2))",
                border: "1px solid rgba(139,92,246,0.35)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "1.3rem",
                boxShadow: "0 8px 24px rgba(124,58,237,0.2)",
                animation: "float 4s ease-in-out infinite",
                flexShrink: 0,
              }}
            >
              🎯
            </div>
            <div>
              <p
                style={{
                  color: "#64748b",
                  fontSize: "0.75rem",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  fontWeight: 500,
                  marginBottom: "2px",
                }}
              >
                AI-POWERED
              </p>
              <h1
                style={{
                  fontSize: "2rem",
                  fontWeight: 800,
                  background:
                    "linear-gradient(135deg, #fff 0%, #c4b5fd 50%, #67e8f9 100%)",
                  backgroundSize: "200% auto",
                  animation: "shimmer 4s linear infinite",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  lineHeight: 1,
                  letterSpacing: "-1px",
                }}
              >
                Mock Interview
              </h1>
            </div>
          </div>
          <p
            className="iv-header-subtitle"
            style={{
              color: "#475569",
              fontSize: "0.9rem",
              paddingLeft: "56px",
              fontFamily: "'DM Sans', sans-serif",
              fontStyle: "italic",
            }}
          >
            Select your specialty · Get AI-generated questions · Receive instant
            feedback
          </p>
        </div>

        {/* ROLE SELECTOR CARD */}
        <div
          className="iv-role-selector"
          style={{
            background:
              "linear-gradient(145deg, rgba(15,12,35,0.95), rgba(10,10,28,0.95))",
            border: "1px solid rgba(139,92,246,0.18)",
            borderRadius: "24px",
            padding: "1.75rem",
            marginBottom: "1.5rem",
            boxShadow:
              "0 24px 60px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.04)",
            animation: "fadeSlideUp 0.6s ease 0.1s both",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 0,
              left: "20%",
              right: "20%",
              height: "1px",
              background:
                "linear-gradient(90deg, transparent, rgba(139,92,246,0.5), transparent)",
            }}
          />

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              marginBottom: "1.25rem",
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: selectedRole?.color || "#8b5cf6",
                display: "inline-block",
                boxShadow: `0 0 8px ${selectedRole?.color || "#8b5cf6"}`,
                transition: "all 0.3s ease",
              }}
            />
            <span
              style={{
                color: "#64748b",
                fontSize: "0.72rem",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                fontWeight: 600,
              }}
            >
              Choose Your Role
            </span>
          </div>

          {/* Role grid — 4 cols desktop, 2 cols mobile via CSS */}
          <div
            className="iv-role-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "0.75rem",
              marginBottom: "1.5rem",
            }}
          >
            {ROLES.map((r, i) => (
              <button
                key={r.id}
                className="role-card"
                onClick={() => setRole(r.id)}
                style={{
                  background:
                    role === r.id
                      ? `linear-gradient(145deg, ${r.color}22, ${r.color}11)`
                      : "rgba(255,255,255,0.02)",
                  border:
                    role === r.id
                      ? `1px solid ${r.color}66`
                      : "1px solid rgba(255,255,255,0.06)",
                  borderRadius: "16px",
                  padding: "1.2rem 0.5rem",
                  cursor: "pointer",
                  textAlign: "center",
                  transition: "all 0.25s ease",
                  position: "relative",
                  overflow: "hidden",
                  transform:
                    role === r.id ? "translateY(-4px)" : "translateY(0)",
                  boxShadow:
                    role === r.id
                      ? `0 12px 32px ${r.glow}, inset 0 1px 0 ${r.color}33`
                      : "0 2px 8px rgba(0,0,0,0.3)",
                  animation: `fadeSlideUp 0.5s ease ${0.1 + i * 0.05}s both`,
                }}
              >
                {role === r.id && (
                  <div
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      right: 0,
                      height: "2px",
                      background: `linear-gradient(90deg, transparent, ${r.color}, transparent)`,
                    }}
                  />
                )}
                <div
                  style={{
                    fontSize: "1.6rem",
                    marginBottom: "0.4rem",
                    filter:
                      role === r.id
                        ? "drop-shadow(0 0 8px rgba(255,255,255,0.5))"
                        : "none",
                    transition: "all 0.3s",
                  }}
                >
                  {r.icon}
                </div>
                <div
                  style={{
                    fontWeight: 700,
                    fontSize: "0.8rem",
                    color: role === r.id ? "#fff" : "#64748b",
                    fontFamily: "'Syne', sans-serif",
                    letterSpacing: "0.02em",
                    transition: "color 0.3s",
                    marginBottom: "0.2rem",
                  }}
                >
                  {r.id}
                </div>
                <div
                  style={{
                    fontSize: "0.65rem",
                    color: role === r.id ? r.color : "#374151",
                    transition: "color 0.3s",
                    fontWeight: 500,
                  }}
                >
                  {r.desc}
                </div>
              </button>
            ))}
          </div>

          {/* Start Button */}
          <button
            onClick={startInterview}
            disabled={loading}
            style={{
              width: "100%",
              padding: "1rem",
              minHeight: 48,
              background: loading
                ? "rgba(124,58,237,0.25)"
                : "linear-gradient(135deg, #7c3aed 0%, #5b21b6 50%, #0891b2 100%)",
              border: loading ? "1px solid rgba(124,58,237,0.3)" : "none",
              borderRadius: "14px",
              color: "#fff",
              fontWeight: 700,
              fontSize: "0.95rem",
              cursor: loading ? "not-allowed" : "pointer",
              transition: "all 0.3s ease",
              letterSpacing: "0.03em",
              fontFamily: "'Syne', sans-serif",
              boxShadow: loading
                ? "none"
                : "0 8px 32px rgba(124,58,237,0.4), inset 0 1px 0 rgba(255,255,255,0.1)",
              position: "relative",
              overflow: "hidden",
              touchAction: "manipulation",
            }}
          >
            {!loading && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.07) 50%, transparent 100%)",
                  backgroundSize: "200% 100%",
                  animation: "shimmer 2s linear infinite",
                }}
              />
            )}
            <span
              style={{
                position: "relative",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.5rem",
              }}
            >
              {loading ? (
                <>
                  <div
                    style={{
                      width: 16,
                      height: 16,
                      border: "2px solid rgba(255,255,255,0.3)",
                      borderTopColor: "#fff",
                      borderRadius: "50%",
                      animation: "spin 0.7s linear infinite",
                    }}
                  />
                  Generating your question...
                </>
              ) : (
                <>🚀 Start Interview — {role}</>
              )}
            </span>
          </button>
        </div>

        {/* QUESTION CARD */}
        {question && (
          <div
            style={{
              background:
                "linear-gradient(145deg, rgba(12,10,30,0.98), rgba(20,15,50,0.95))",
              border: `1px solid ${selectedRole?.color}33`,
              borderRadius: "24px",
              padding: "1.75rem",
              marginBottom: "1.5rem",
              boxShadow: `0 24px 60px rgba(0,0,0,0.5), 0 0 0 1px ${selectedRole?.color}11, inset 0 1px 0 rgba(255,255,255,0.04)`,
              animation: "fadeSlideUp 0.5s ease both",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: "2px",
                background: `linear-gradient(90deg, transparent, ${selectedRole?.color || "#8b5cf6"}, transparent)`,
              }}
            />
            <div
              style={{
                position: "absolute",
                right: -30,
                top: -30,
                width: 160,
                height: 160,
                borderRadius: "50%",
                background: `radial-gradient(circle, ${selectedRole?.color || "#8b5cf6"}15, transparent 70%)`,
                pointerEvents: "none",
              }}
            />

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.6rem",
                marginBottom: "1.2rem",
              }}
            >
              <div
                style={{
                  background: `linear-gradient(135deg, ${selectedRole?.color || "#8b5cf6"}33, ${selectedRole?.color || "#8b5cf6"}11)`,
                  border: `1px solid ${selectedRole?.color || "#8b5cf6"}44`,
                  padding: "0.25rem 0.7rem",
                  borderRadius: "999px",
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  color: selectedRole?.color || "#a78bfa",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                }}
              >
                📝 Question
              </div>
              <span style={{ color: "#374151", fontSize: "0.75rem" }}>·</span>
              <span
                style={{
                  color: "#475569",
                  fontSize: "0.75rem",
                  fontStyle: "italic",
                  fontFamily: "'DM Sans', sans-serif",
                }}
              >
                {role} Role
              </span>
            </div>
            <p
              style={{
                fontSize: "1.05rem",
                lineHeight: 1.8,
                color: "#cbd5e1",
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 300,
                position: "relative",
              }}
            >
              {question}
            </p>
          </div>
        )}

        {/* ANSWER CARD */}
        {question && (
          <div
            style={{
              background:
                "linear-gradient(145deg, rgba(10,10,25,0.95), rgba(15,12,35,0.9))",
              border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: "24px",
              padding: "1.75rem",
              marginBottom: "1.5rem",
              boxShadow:
                "0 20px 50px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.03)",
              animation: "fadeSlideUp 0.5s ease 0.1s both",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                right: -20,
                bottom: -20,
                width: 120,
                height: 120,
                borderRadius: "50%",
                background:
                  "radial-gradient(circle, rgba(16,185,129,0.08), transparent 70%)",
                pointerEvents: "none",
              }}
            />

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                marginBottom: "1.1rem",
              }}
            >
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: "#34d399",
                  display: "inline-block",
                  boxShadow: "0 0 8px #34d399",
                }}
              />
              <span
                style={{
                  color: "#475569",
                  fontSize: "0.72rem",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  fontWeight: 600,
                }}
              >
                Your Answer
              </span>
            </div>

            <textarea
              rows={7}
              placeholder="Type your answer here… be thorough, explain your reasoning clearly."
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              disabled={submitting}
              style={{
                width: "100%",
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: "14px",
                padding: "1rem 1.1rem",
                color: "#e2e8f0",
                fontSize: "16px",
                resize: "vertical",
                outline: "none",
                marginBottom: "1.2rem",
                fontFamily: "'DM Sans', sans-serif",
                lineHeight: 1.7,
                transition: "border-color 0.2s, box-shadow 0.2s",
                fontWeight: 300,
              }}
            />

            <button
              onClick={handleSubmit}
              disabled={submitting || !answer.trim()}
              style={{
                width: "100%",
                padding: "1rem",
                minHeight: 48,
                background: submitting
                  ? "rgba(16,185,129,0.2)"
                  : !answer.trim()
                    ? "rgba(255,255,255,0.04)"
                    : "linear-gradient(135deg, #059669, #10b981, #34d399)",
                border: !answer.trim()
                  ? "1px solid rgba(255,255,255,0.06)"
                  : "none",
                borderRadius: "14px",
                color: !answer.trim() ? "#374151" : "#fff",
                fontWeight: 700,
                fontSize: "0.95rem",
                cursor:
                  submitting || !answer.trim() ? "not-allowed" : "pointer",
                transition: "all 0.3s ease",
                fontFamily: "'Syne', sans-serif",
                letterSpacing: "0.03em",
                boxShadow:
                  answer.trim() && !submitting
                    ? "0 8px 28px rgba(16,185,129,0.35), inset 0 1px 0 rgba(255,255,255,0.1)"
                    : "none",
                position: "relative",
                overflow: "hidden",
                touchAction: "manipulation",
              }}
            >
              {answer.trim() && !submitting && (
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.06) 50%, transparent 100%)",
                    backgroundSize: "200% 100%",
                    animation: "shimmer 2s linear infinite",
                  }}
                />
              )}
              <span
                style={{
                  position: "relative",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "0.5rem",
                }}
              >
                {submitting ? (
                  <>
                    <div
                      style={{
                        width: 16,
                        height: 16,
                        border: "2px solid rgba(255,255,255,0.3)",
                        borderTopColor: "#fff",
                        borderRadius: "50%",
                        animation: "spin 0.7s linear infinite",
                      }}
                    />
                    Evaluating your answer…
                  </>
                ) : (
                  <>✅ Submit for AI Evaluation</>
                )}
              </span>
            </button>
          </div>
        )}

        {/* FEEDBACK CARD */}
        {feedback && (
          <div
            style={{
              background:
                "linear-gradient(145deg, rgba(10,8,28,0.99), rgba(18,14,45,0.97))",
              border: "1px solid rgba(139,92,246,0.25)",
              borderRadius: "28px",
              padding: "2rem",
              boxShadow:
                "0 32px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(139,92,246,0.08), inset 0 1px 0 rgba(255,255,255,0.04)",
              animation: "fadeSlideUp 0.6s ease both",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: "2px",
                background: `linear-gradient(90deg, transparent, ${scoreColor(feedback.score)}, #8b5cf6, transparent)`,
              }}
            />
            <div
              style={{
                position: "absolute",
                top: -40,
                right: -40,
                width: 200,
                height: 200,
                borderRadius: "50%",
                background: `radial-gradient(circle, ${scoreColor(feedback.score)}20, transparent 70%)`,
                pointerEvents: "none",
              }}
            />

            {/* Header — stacks on mobile via CSS */}
            <div
              className="iv-feedback-header"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: "2rem",
              }}
            >
              <div>
                <p
                  style={{
                    color: "#374151",
                    fontSize: "0.7rem",
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    fontWeight: 600,
                    marginBottom: "4px",
                  }}
                >
                  AI EVALUATION
                </p>
                <h3
                  style={{
                    fontSize: "1.3rem",
                    fontWeight: 800,
                    color: "#fff",
                    fontFamily: "'Syne', sans-serif",
                    letterSpacing: "-0.5px",
                  }}
                >
                  📊 Interview Feedback
                </h3>
              </div>

              {/* Score badge */}
              <div
                className="iv-score-badge"
                style={{
                  position: "relative",
                  animation:
                    "scoreReveal 0.5s cubic-bezier(0.34,1.56,0.64,1) both",
                  flexShrink: 0,
                }}
              >
                <div
                  style={{
                    width: 80,
                    height: 80,
                    borderRadius: "50%",
                    background: `conic-gradient(${scoreColor(feedback.score)} ${feedback.score * 36}deg, rgba(255,255,255,0.05) 0deg)`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    position: "relative",
                    boxShadow: `0 0 30px ${scoreColor(feedback.score)}55`,
                  }}
                >
                  <div
                    style={{
                      width: 64,
                      height: 64,
                      borderRadius: "50%",
                      background: "#0a0818",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "1.3rem",
                        fontWeight: 800,
                        color: scoreColor(feedback.score),
                        lineHeight: 1,
                        fontFamily: "'Syne', sans-serif",
                      }}
                    >
                      {feedback.score}
                    </span>
                    <span
                      style={{
                        fontSize: "0.55rem",
                        color: "#374151",
                        fontWeight: 600,
                      }}
                    >
                      /10
                    </span>
                  </div>
                </div>
                <div
                  style={{
                    position: "absolute",
                    bottom: -6,
                    left: "50%",
                    transform: "translateX(-50%)",
                    background: `${scoreColor(feedback.score)}22`,
                    border: `1px solid ${scoreColor(feedback.score)}44`,
                    color: scoreColor(feedback.score),
                    padding: "2px 8px",
                    borderRadius: "999px",
                    fontSize: "0.6rem",
                    fontWeight: 700,
                    whiteSpace: "nowrap",
                    letterSpacing: "0.06em",
                  }}
                >
                  {scoreLabel(feedback.score)}
                </div>
              </div>
            </div>

            {/* Feedback sections */}
            <div style={{ display: "grid", gap: "0.9rem" }}>
              {[
                {
                  key: "strengths",
                  label: "✅ Strengths",
                  color: "#34d399",
                  bg: "rgba(52,211,153,0.06)",
                  border: "rgba(52,211,153,0.18)",
                  delay: "0s",
                },
                {
                  key: "weaknesses",
                  label: "⚠️ Areas to Improve",
                  color: "#fbbf24",
                  bg: "rgba(251,191,36,0.06)",
                  border: "rgba(251,191,36,0.18)",
                  delay: "0.08s",
                },
                {
                  key: "modelAnswer",
                  label: "💡 Model Answer",
                  color: "#818cf8",
                  bg: "rgba(129,140,248,0.06)",
                  border: "rgba(129,140,248,0.18)",
                  delay: "0.16s",
                },
              ].map(({ key, label, color, bg, border, delay }) => (
                <div
                  key={key}
                  style={{
                    background: bg,
                    border: `1px solid ${border}`,
                    borderRadius: "16px",
                    padding: "1.1rem 1.2rem",
                    animation: `fadeSlideIn 0.5s ease ${delay} both`,
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      left: 0,
                      top: 0,
                      bottom: 0,
                      width: "3px",
                      background: `linear-gradient(to bottom, ${color}, ${color}44)`,
                      borderRadius: "0 2px 2px 0",
                    }}
                  />
                  <p
                    style={{
                      color: color,
                      fontWeight: 700,
                      marginBottom: "0.6rem",
                      fontSize: "0.8rem",
                      letterSpacing: "0.05em",
                      textTransform: "uppercase",
                      fontFamily: "'Syne', sans-serif",
                    }}
                  >
                    {label}
                  </p>
                  <p
                    style={{
                      color: "#94a3b8",
                      lineHeight: 1.75,
                      fontSize: "0.9rem",
                      fontFamily: "'DM Sans', sans-serif",
                      fontWeight: 300,
                    }}
                  >
                    {feedback[key]}
                  </p>
                </div>
              ))}
            </div>

            {/* Try again button */}
            <button
              onClick={() => {
                setFeedback(null);
                setQuestion("");
                setAnswer("");
              }}
              style={{
                marginTop: "1.5rem",
                width: "100%",
                padding: "0.85rem",
                minHeight: 44,
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "14px",
                color: "#64748b",
                fontWeight: 600,
                fontSize: "0.85rem",
                cursor: "pointer",
                transition: "all 0.2s",
                fontFamily: "'Syne', sans-serif",
                letterSpacing: "0.04em",
                touchAction: "manipulation",
              }}
              onMouseOver={(e) => {
                e.target.style.background = "rgba(139,92,246,0.1)";
                e.target.style.borderColor = "rgba(139,92,246,0.3)";
                e.target.style.color = "#a78bfa";
              }}
              onMouseOut={(e) => {
                e.target.style.background = "rgba(255,255,255,0.03)";
                e.target.style.borderColor = "rgba(255,255,255,0.08)";
                e.target.style.color = "#64748b";
              }}
            >
              ↩ Try Another Question
            </button>
          </div>
        )}

        <div style={{ height: "3rem" }} />
      </div>
    </div>
  );
}

export default Interview;
