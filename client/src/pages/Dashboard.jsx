import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

const STYLE_ID = "devprep-dash-styles";
function injectStyles() {
  if (document.getElementById(STYLE_ID)) return;
  const el = document.createElement("style");
  el.id = STYLE_ID;
  el.textContent = `
    @import url('https://fonts.googleapis.com/css2?family=Clash+Display:wght@400;500;600;700&family=Cabinet+Grotesk:wght@300;400;500;700;800&family=JetBrains+Mono:wght@300;400;500&display=swap');
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

    #dp-root * { box-sizing: border-box !important; margin:0; padding:0; }

    @keyframes dp-orb1 { 0%,100%{transform:translate(0,0) scale(1)} 33%{transform:translate(60px,-40px) scale(1.15)} 66%{transform:translate(-30px,50px) scale(0.9)} }
    @keyframes dp-orb2 { 0%,100%{transform:translate(0,0) scale(1)} 33%{transform:translate(-50px,30px) scale(1.1)} 66%{transform:translate(40px,-50px) scale(0.95)} }
    @keyframes dp-orb3 { 0%,100%{transform:translate(0,0) scale(1)} 50%{transform:translate(30px,30px) scale(1.2)} }
    @keyframes dp-fadeup { from{opacity:0;transform:translateY(32px)} to{opacity:1;transform:translateY(0)} }
    @keyframes dp-fadein { from{opacity:0} to{opacity:1} }
    @keyframes dp-shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }
    @keyframes dp-float-a { 0%,100%{transform:translateY(0) rotate(0)} 50%{transform:translateY(-10px) rotate(0.5deg)} }
    @keyframes dp-float-b { 0%,100%{transform:translateY(0) rotate(0)} 50%{transform:translateY(-14px) rotate(-0.5deg)} }
    @keyframes dp-float-c { 0%,100%{transform:translateY(0) rotate(0)} 50%{transform:translateY(-8px) rotate(0.3deg)} }
    @keyframes dp-float-d { 0%,100%{transform:translateY(0) rotate(0)} 50%{transform:translateY(-12px) rotate(-0.8deg)} }
    @keyframes dp-bar { from{width:0} }
    @keyframes dp-ring { from{stroke-dashoffset:326.73} }
    @keyframes dp-pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.4;transform:scale(0.75)} }
    @keyframes dp-scan { 0%{top:0%} 100%{top:100%} }
    @keyframes dp-count { from{opacity:0;transform:translateY(12px) scale(0.8)} to{opacity:1;transform:translateY(0) scale(1)} }
    @keyframes dp-border-glow { 0%,100%{opacity:0.5} 50%{opacity:1} }
    @keyframes dp-ticker { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }
    @keyframes dp-spotlight { 0%,100%{opacity:0.4;transform:scale(1)} 50%{opacity:0.7;transform:scale(1.05)} }

    #dp-root .dp-sc-1 { animation: dp-float-a 5s ease-in-out infinite; }
    #dp-root .dp-sc-2 { animation: dp-float-b 6s 0.5s ease-in-out infinite; }
    #dp-root .dp-sc-3 { animation: dp-float-c 5.5s 1s ease-in-out infinite; }
    #dp-root .dp-sc-4 { animation: dp-float-d 6.5s 1.5s ease-in-out infinite; }

    #dp-root .dp-shimmer {
      background: linear-gradient(90deg, rgba(255,255,255,0.04) 25%, rgba(255,255,255,0.1) 50%, rgba(255,255,255,0.04) 75%);
      background-size: 200% 100%;
      animation: dp-shimmer 1.6s infinite;
      border-radius: 10px;
    }
    #dp-root .dp-bar-fill { animation: dp-bar 1.2s cubic-bezier(.34,1.56,.64,1) both; }
    #dp-root .dp-ring-fill { animation: dp-ring 1.4s cubic-bezier(.34,1.56,.64,1) both; }

    #dp-root .dp-navbtn:hover {
      background: rgba(255,255,255,0.07) !important;
      border-color: rgba(255,255,255,0.15) !important;
      color: #e2e8f0 !important;
      transform: translateY(-1px) !important;
    }
    #dp-root .dp-logout:hover {
      background: rgba(248,113,113,0.18) !important;
      border-color: rgba(248,113,113,0.4) !important;
      transform: translateY(-1px) !important;
    }
    #dp-root .dp-action-btn:hover {
      background: rgba(255,255,255,0.06) !important;
      transform: translateX(4px) !important;
    }
    #dp-root .dp-action-btn:hover .dp-arr { color: #00e5ff !important; transform: translateX(4px) !important; }

    #dp-root .dp-stat-card:hover {
      transform: translateY(-6px) !important;
      box-shadow: var(--card-hover-shadow) !important;
    }

    #dp-root .dp-scan-line {
      position: absolute; left:0; right:0; height:1px;
      background: linear-gradient(90deg, transparent, rgba(0,229,255,0.5), transparent);
      animation: dp-scan 3.5s ease-in-out infinite;
      pointer-events: none;
    }

    #dp-root .dp-h1-reveal { animation: dp-fadeup 0.7s cubic-bezier(0.16,1,0.3,1) both; }
    #dp-root .dp-stats-reveal { animation: dp-fadeup 0.7s 0.12s cubic-bezier(0.16,1,0.3,1) both; }
    #dp-root .dp-bottom-reveal { animation: dp-fadeup 0.7s 0.22s cubic-bezier(0.16,1,0.3,1) both; }

    /* ── HAMBURGER MENU ── */
    #dp-root .dp-hamburger {
      display: none;
      flex-direction: column;
      gap: 5px;
      background: transparent;
      border: 1px solid rgba(255,255,255,0.1);
      border-radius: 10px;
      padding: 10px;
      cursor: pointer;
      z-index: 300;
    }
    #dp-root .dp-hamburger span {
      display: block;
      width: 20px;
      height: 2px;
      background: #e2e8f0;
      border-radius: 2px;
      transition: all 0.3s ease;
    }

    /* ── MOBILE DRAWER ── */
    #dp-root .dp-mobile-nav {
      display: none;
      position: fixed;
      top: 68px;
      left: 0;
      right: 0;
      background: rgba(3,4,10,0.98);
      backdrop-filter: blur(28px);
      border-bottom: 1px solid rgba(255,255,255,0.08);
      padding: 16px;
      flex-direction: column;
      gap: 8px;
      z-index: 199;
    }
    #dp-root .dp-mobile-nav.open { display: flex; }
    #dp-root .dp-mobile-navbtn {
      padding: 12px 16px;
      background: rgba(255,255,255,0.04);
      border: 1px solid rgba(255,255,255,0.08);
      border-radius: 12px;
      color: #e2e8f0;
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
      text-align: left;
      display: flex;
      align-items: center;
      gap: 10px;
      width: 100%;
      transition: background 0.2s;
    }
    #dp-root .dp-mobile-navbtn:hover { background: rgba(255,255,255,0.08); }
    #dp-root .dp-mobile-logout {
      padding: 12px 16px;
      background: rgba(248,113,113,0.08);
      border: 1px solid rgba(248,113,113,0.2);
      border-radius: 12px;
      color: #f87171;
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
      text-align: left;
      display: flex;
      align-items: center;
      gap: 10px;
      width: 100%;
    }

    /* ── RESPONSIVE BREAKPOINTS ── */

    /* Tablet: 2-col stat grid, stacked bottom row */
    @media (max-width: 900px) {
      #dp-root .dp-stat-grid {
        grid-template-columns: repeat(2, 1fr) !important;
      }
      #dp-root .dp-bottom-grid {
        grid-template-columns: 1fr !important;
      }
      #dp-root .dp-main {
        padding: 32px 20px 80px !important;
      }
    }

    /* Mobile: single col everything, hamburger nav */
    @media (max-width: 600px) {
      #dp-root .dp-navbar {
        padding: 0 16px !important;
      }
      #dp-root .dp-desktop-nav {
        display: none !important;
      }
      #dp-root .dp-hamburger {
        display: flex !important;
      }
      #dp-root .dp-stat-grid {
        grid-template-columns: repeat(2, 1fr) !important;
        gap: 12px !important;
      }
      #dp-root .dp-stat-card {
        padding: 18px 14px 16px !important;
        border-radius: 18px !important;
      }
      #dp-root .dp-stat-number {
        font-size: 34px !important;
      }
      #dp-root .dp-stat-icon {
        width: 36px !important;
        height: 36px !important;
        font-size: 16px !important;
        margin-bottom: 14px !important;
      }
      #dp-root .dp-hero-row {
        flex-direction: column !important;
        align-items: flex-start !important;
        gap: 20px !important;
      }
      #dp-root .dp-hero-h1 {
        font-size: 36px !important;
      }
      #dp-root .dp-clock {
        width: 100% !important;
        text-align: left !important;
        padding: 14px 18px !important;
      }
      #dp-root .dp-clock-time {
        font-size: 30px !important;
      }
      #dp-root .dp-main {
        padding: 24px 14px 80px !important;
      }
      #dp-root .dp-watermark {
        display: none !important;
      }
      #dp-root .dp-bottom-grid {
        grid-template-columns: 1fr !important;
        gap: 14px !important;
      }
      #dp-root .dp-section-label {
        margin-bottom: 16px !important;
      }
      #dp-root .dp-hero {
        margin-bottom: 32px !important;
      }
      #dp-root .dp-logo-text {
        font-size: 16px !important;
      }
    }
  `;
  document.head.appendChild(el);
}

export default function Dashboard() {
  const { user, logout, token } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [time, setTime] = useState(new Date());
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    injectStyles();
    (async () => {
      try {
        const r = await fetch(
          `${import.meta.env.VITE_API_URL}/api/interview/stats`,
          { headers: { Authorization: "Bearer " + token } },
        );
        setStats(await r.json());
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
    const t = setInterval(() => setTime(new Date()), 1000);
    const onMouse = (e) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", onMouse);
    return () => {
      clearInterval(t);
      window.removeEventListener("mousemove", onMouse);
    };
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const greeting = () => {
    const h = new Date().getHours();
    return h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
  };

  const scoreColor = (v) =>
    v >= 8 ? "#4ade80" : v >= 5 ? "#fbbf24" : "#f87171";

  const T = {
    bg: "#03040a",
    card: "rgba(12,16,28,0.95)",
    border: "rgba(255,255,255,0.07)",
    text: "#f1f5f9",
    muted: "rgba(241,245,249,0.38)",
    accent: "#00e5ff",
    purple: "#8b5cf6",
    green: "#4ade80",
    amber: "#fbbf24",
    red: "#f87171",
    pink: "#f472b6",
    fh: "'Syne', sans-serif",
    fb: "'DM Sans', sans-serif",
    fm: "'JetBrains Mono', monospace",
  };

  const avg = stats?.averageScore ?? 0;
  const R = 54;
  const CIRC = 2 * Math.PI * R;
  const offset = CIRC - (Math.min(avg, 10) / 10) * CIRC;
  const rCol = scoreColor(avg);

  const navLinks = [
    { label: "Interview", path: "/interview", icon: "🎯" },
    { label: "History", path: "/history", icon: "📋" },
    { label: "Problems", path: "/problems", icon: "💻" },
  ];

  const statCards = [
    {
      icon: "🎤",
      label: "Total Interviews",
      key: "totalInterviews",
      color: T.accent,
      glow: "rgba(0,229,255,0.18)",
      ibg: "rgba(0,229,255,0.08)",
      cls: "dp-sc-1",
      suffix: "",
    },
    {
      icon: "📊",
      label: "Average Score",
      key: "averageScore",
      color: T.purple,
      glow: "rgba(139,92,246,0.18)",
      ibg: "rgba(139,92,246,0.1)",
      cls: "dp-sc-2",
      suffix: "/10",
    },
    {
      icon: "🏆",
      label: "Best Score",
      key: "bestScore",
      color: T.green,
      glow: "rgba(74,222,128,0.18)",
      ibg: "rgba(74,222,128,0.08)",
      cls: "dp-sc-3",
      suffix: "/10",
      badge: "PEAK",
    },
    {
      icon: "🗓️",
      label: "This Week",
      key: "thisWeek",
      color: T.amber,
      glow: "rgba(251,191,36,0.18)",
      ibg: "rgba(251,191,36,0.08)",
      cls: "dp-sc-4",
      suffix: "",
    },
  ];

  const quickActions = [
    {
      icon: "🎯",
      label: "Start Interview",
      sub: "AI-powered mock session",
      path: "/interview",
      color: T.accent,
      glow: "rgba(0,229,255,0.12)",
    },
    {
      icon: "💻",
      label: "Practice Problems",
      sub: "Sharpen your coding skills",
      path: "/problems",
      color: T.purple,
      glow: "rgba(139,92,246,0.12)",
    },
    {
      icon: "📋",
      label: "View History",
      sub: "Review sessions & AI feedback",
      path: "/history",
      color: T.green,
      glow: "rgba(74,222,128,0.12)",
    },
  ];

  return (
    <div
      id="dp-root"
      style={{
        fontFamily: T.fb,
        background: T.bg,
        color: T.text,
        minHeight: "100vh",
        position: "relative",
        overflowX: "hidden",
      }}
    >
      {/* Cursor spotlight — desktop only */}
      <div
        style={{
          position: "fixed",
          pointerEvents: "none",
          zIndex: 1,
          width: 600,
          height: 600,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(139,92,246,0.05) 0%, transparent 65%)",
          left: mousePos.x - 300,
          top: mousePos.y - 300,
          transition: "left 0.15s ease, top 0.15s ease",
        }}
      />

      {/* ── AMBIENT BG ── */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          zIndex: 0,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse at 20% 20%, rgba(139,92,246,0.12) 0%, transparent 50%), radial-gradient(ellipse at 80% 80%, rgba(0,229,255,0.07) 0%, transparent 50%), radial-gradient(ellipse at 50% 50%, rgba(244,114,182,0.04) 0%, transparent 60%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 900,
            height: 900,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(139,92,246,0.2), transparent 60%)",
            filter: "blur(60px)",
            top: -350,
            left: -300,
            animation: "dp-orb1 25s ease-in-out infinite alternate",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 700,
            height: 700,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(0,229,255,0.15), transparent 60%)",
            filter: "blur(60px)",
            bottom: -250,
            right: -200,
            animation: "dp-orb2 20s ease-in-out infinite alternate",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 400,
            height: 400,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(244,114,182,0.1), transparent 60%)",
            filter: "blur(50px)",
            top: "60%",
            left: "60%",
            animation: "dp-orb3 18s ease-in-out infinite alternate",
          }}
        />
        <div
          style={{
            position: "fixed",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.015) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.015) 1px,transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        <div
          style={{
            position: "fixed",
            inset: 0,
            opacity: 0.025,
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
            backgroundRepeat: "repeat",
            backgroundSize: "128px",
          }}
        />
      </div>

      {/* ── NAVBAR ── */}
      <nav
        className="dp-navbar"
        style={{
          position: "sticky",
          top: 0,
          zIndex: 200,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 48px",
          height: 68,
          background: "rgba(3,4,10,0.75)",
          backdropFilter: "blur(28px)",
          WebkitBackdropFilter: "blur(28px)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 11,
              background: "linear-gradient(135deg, #00e5ff, #8b5cf6)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 17,
              flexShrink: 0,
              boxShadow:
                "0 0 20px rgba(0,229,255,0.35), 0 0 60px rgba(139,92,246,0.2)",
            }}
          >
            ⚡
          </div>
          <span
            className="dp-logo-text"
            style={{
              fontFamily: T.fh,
              fontSize: 20,
              fontWeight: 800,
              background: "linear-gradient(90deg, #00e5ff, #a78bfa)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              letterSpacing: "-0.02em",
            }}
          >
            DevPrep AI
          </span>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 5,
              marginLeft: 2,
              padding: "3px 8px",
              background: "rgba(74,222,128,0.1)",
              border: "1px solid rgba(74,222,128,0.2)",
              borderRadius: 99,
            }}
          >
            <div
              style={{
                width: 5,
                height: 5,
                borderRadius: "50%",
                background: T.green,
                animation: "dp-pulse 2s ease-in-out infinite",
              }}
            />
            <span
              style={{
                fontSize: 9,
                color: T.green,
                fontWeight: 700,
                letterSpacing: "0.08em",
              }}
            >
              LIVE
            </span>
          </div>
        </div>

        {/* Desktop Nav */}
        <div
          className="dp-desktop-nav"
          style={{ display: "flex", alignItems: "center", gap: 6 }}
        >
          {navLinks.map((n) => (
            <button
              key={n.path}
              className="dp-navbtn"
              onClick={() => navigate(n.path)}
              style={{
                padding: "7px 16px",
                background: "transparent",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 10,
                color: T.muted,
                fontFamily: T.fb,
                fontSize: 13,
                fontWeight: 500,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 6,
                transition: "all .2s",
              }}
            >
              {n.icon} {n.label}
            </button>
          ))}
          <button
            className="dp-logout"
            onClick={handleLogout}
            style={{
              padding: "7px 16px",
              marginLeft: 4,
              background: "rgba(248,113,113,0.08)",
              border: "1px solid rgba(248,113,113,0.2)",
              borderRadius: 10,
              color: T.red,
              fontFamily: T.fb,
              fontSize: 13,
              fontWeight: 500,
              cursor: "pointer",
              transition: "all .2s",
            }}
          >
            Sign Out
          </button>
        </div>

        {/* Hamburger — mobile only */}
        <button
          className="dp-hamburger"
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

      {/* Mobile Drawer */}
      <div className={`dp-mobile-nav ${menuOpen ? "open" : ""}`}>
        {navLinks.map((n) => (
          <button
            key={n.path}
            className="dp-mobile-navbtn"
            onClick={() => {
              navigate(n.path);
              setMenuOpen(false);
            }}
          >
            {n.icon} {n.label}
          </button>
        ))}
        <button className="dp-mobile-logout" onClick={handleLogout}>
          🚪 Sign Out
        </button>
      </div>

      {/* ── MAIN ── */}
      <main
        className="dp-main"
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: 1200,
          margin: "0 auto",
          padding: "48px 36px 100px",
        }}
      >
        {/* ── HERO HEADER ── */}
        <div
          className="dp-h1-reveal dp-hero"
          style={{ marginBottom: 56, position: "relative" }}
        >
          {/* Watermark — hidden on mobile via CSS */}
          <div
            className="dp-watermark"
            style={{
              position: "absolute",
              top: -20,
              left: -10,
              fontSize: 120,
              fontWeight: 900,
              fontFamily: T.fh,
              color: "rgba(255,255,255,0.015)",
              pointerEvents: "none",
              letterSpacing: "-0.05em",
              lineHeight: 1,
              userSelect: "none",
              whiteSpace: "nowrap",
            }}
          >
            DASHBOARD
          </div>

          <div
            className="dp-hero-row"
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
            }}
          >
            <div>
              {/* Greeting pill */}
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "5px 14px",
                  marginBottom: 16,
                  background: "rgba(0,229,255,0.07)",
                  border: "1px solid rgba(0,229,255,0.18)",
                  borderRadius: 99,
                }}
              >
                <div
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: T.accent,
                    animation: "dp-pulse 1.8s ease-in-out infinite",
                  }}
                />
                <span
                  style={{
                    fontSize: 11,
                    color: T.accent,
                    fontWeight: 700,
                    letterSpacing: "0.12em",
                    fontFamily: T.fh,
                  }}
                >
                  {greeting().toUpperCase()}
                </span>
              </div>

              <h1
                className="dp-hero-h1"
                style={{
                  fontFamily: T.fh,
                  fontSize: 52,
                  fontWeight: 800,
                  letterSpacing: "-0.04em",
                  lineHeight: 1.05,
                  margin: 0,
                }}
              >
                <span
                  style={{
                    background:
                      "linear-gradient(135deg, #fff 0%, #c4b5fd 50%, #67e8f9 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundSize: "200% auto",
                    animation: "dp-shimmer 5s linear infinite",
                  }}
                >
                  {user?.username || "Welcome back"}
                </span>{" "}
                <span style={{ fontSize: 46 }}>👋</span>
              </h1>
              <p
                style={{
                  fontSize: 14,
                  color: T.muted,
                  marginTop: 8,
                  fontFamily: T.fb,
                  fontStyle: "italic",
                }}
              >
                {user?.email}
              </p>
            </div>

            {/* Clock */}
            <div
              className="dp-clock"
              style={{
                textAlign: "right",
                padding: "20px 28px",
                background: "rgba(12,16,28,0.8)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: 20,
                backdropFilter: "blur(20px)",
                boxShadow:
                  "0 20px 60px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)",
                position: "relative",
                overflow: "hidden",
                flexShrink: 0,
              }}
            >
              <div className="dp-scan-line" />
              <div
                className="dp-clock-time"
                style={{
                  fontFamily: T.fm,
                  fontSize: 44,
                  fontWeight: 500,
                  letterSpacing: "-0.03em",
                  lineHeight: 1,
                  background:
                    "linear-gradient(135deg, #fff, rgba(255,255,255,0.6))",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                {time.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </div>
              <div
                style={{
                  fontSize: 12,
                  color: T.muted,
                  marginTop: 6,
                  letterSpacing: "0.04em",
                  fontFamily: T.fb,
                }}
              >
                {time.toLocaleDateString([], {
                  weekday: "long",
                  month: "long",
                  day: "numeric",
                })}
              </div>
            </div>
          </div>
        </div>

        {/* ── SECTION LABEL ── */}
        <div
          className="dp-section-label"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            marginBottom: 24,
          }}
        >
          <span
            style={{
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: T.muted,
              fontFamily: T.fh,
              whiteSpace: "nowrap",
            }}
          >
            Your Progress
          </span>
          <div
            style={{
              flex: 1,
              height: 1,
              background:
                "linear-gradient(90deg, rgba(255,255,255,0.1), transparent)",
            }}
          />
          {!loading && stats && (
            <span
              style={{
                fontSize: 11,
                color: T.accent,
                fontFamily: T.fm,
                letterSpacing: "0.06em",
              }}
            >
              {stats.totalInterviews} sessions total
            </span>
          )}
        </div>

        {/* ── STAT CARDS ── */}
        <div
          className="dp-stats-reveal dp-stat-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4,1fr)",
            gap: 18,
            marginBottom: 28,
          }}
        >
          {statCards.map((s, i) => (
            <div
              key={i}
              className={`dp-stat-card ${s.cls}`}
              style={{
                background: T.card,
                border: `1px solid ${T.border}`,
                borderRadius: 24,
                padding: "28px 24px 24px",
                position: "relative",
                overflow: "hidden",
                boxShadow: `0 4px 6px rgba(0,0,0,0.2), 0 24px 60px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.06)`,
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
                "--card-hover-shadow": `0 24px 80px rgba(0,0,0,0.6), 0 0 0 1px ${s.color}22, ${`0 0 40px ${s.glow}`}`,
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: 2,
                  background: `linear-gradient(90deg, ${s.color}, ${s.color}44, transparent)`,
                  animation: "dp-border-glow 3s ease-in-out infinite",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  top: -60,
                  left: -60,
                  width: 180,
                  height: 180,
                  borderRadius: "50%",
                  background: s.glow,
                  filter: "blur(50px)",
                  pointerEvents: "none",
                }}
              />

              {s.badge && (
                <div
                  style={{
                    position: "absolute",
                    top: 16,
                    right: 16,
                    fontSize: 9,
                    fontWeight: 800,
                    letterSpacing: "0.1em",
                    padding: "3px 8px",
                    borderRadius: 99,
                    background: `${T.green}18`,
                    color: T.green,
                    border: `1px solid ${T.green}30`,
                    fontFamily: T.fh,
                  }}
                >
                  {s.badge}
                </div>
              )}

              <div
                className="dp-stat-icon"
                style={{
                  width: 46,
                  height: 46,
                  borderRadius: 15,
                  background: s.ibg,
                  border: `1px solid ${s.color}22`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 20,
                  marginBottom: 22,
                  boxShadow: `0 8px 20px ${s.glow}`,
                }}
              >
                {s.icon}
              </div>

              {loading ? (
                <>
                  <div
                    className="dp-shimmer"
                    style={{ height: 44, width: "60%", marginBottom: 10 }}
                  />
                  <div
                    className="dp-shimmer"
                    style={{ height: 12, width: "75%" }}
                  />
                </>
              ) : (
                <>
                  <div
                    className="dp-stat-number"
                    style={{
                      fontFamily: T.fh,
                      fontSize: 46,
                      fontWeight: 800,
                      letterSpacing: "-0.05em",
                      lineHeight: 1,
                      color: s.color,
                      marginBottom: 4,
                      animation:
                        "dp-count 0.5s cubic-bezier(0.34,1.56,0.64,1) both",
                      textShadow: `0 0 30px ${s.color}55`,
                    }}
                  >
                    {stats?.[s.key] ?? 0}
                    <span
                      style={{
                        fontSize: 16,
                        color: `${s.color}80`,
                        fontWeight: 600,
                        letterSpacing: 0,
                      }}
                    >
                      {s.suffix}
                    </span>
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      color: T.muted,
                      letterSpacing: "0.02em",
                      marginBottom: 18,
                      fontFamily: T.fb,
                    }}
                  >
                    {s.label}
                  </div>
                  <div
                    style={{
                      height: 3,
                      borderRadius: 99,
                      background: "rgba(255,255,255,0.05)",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      className="dp-bar-fill"
                      style={{
                        height: "100%",
                        borderRadius: 99,
                        background: `linear-gradient(90deg, ${s.color}, ${s.color}88)`,
                        width: `${Math.min(((stats?.[s.key] ?? 0) / (s.key === "totalInterviews" || s.key === "thisWeek" ? Math.max(stats?.totalInterviews, 1) : 10)) * 100, 100)}%`,
                        boxShadow: `0 0 8px ${s.color}88`,
                      }}
                    />
                  </div>
                </>
              )}
            </div>
          ))}
        </div>

        {/* ── BOTTOM ROW ── */}
        <div
          className="dp-bottom-reveal dp-bottom-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1.1fr 0.9fr",
            gap: 18,
          }}
        >
          {/* ── QUICK ACTIONS ── */}
          <div
            style={{
              background: T.card,
              border: `1px solid ${T.border}`,
              borderRadius: 24,
              padding: "28px 26px",
              position: "relative",
              overflow: "hidden",
              boxShadow:
                "0 24px 60px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.05)",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: -80,
                left: -80,
                width: 240,
                height: 240,
                borderRadius: "50%",
                background:
                  "radial-gradient(circle, rgba(139,92,246,0.1), transparent 70%)",
                filter: "blur(40px)",
                pointerEvents: "none",
              }}
            />
            <div
              style={{
                position: "absolute",
                bottom: -40,
                right: -40,
                width: 160,
                height: 160,
                borderRadius: "50%",
                background:
                  "radial-gradient(circle, rgba(0,229,255,0.07), transparent 70%)",
                filter: "blur(30px)",
                pointerEvents: "none",
              }}
            />

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginBottom: 24,
              }}
            >
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 10,
                  background: "rgba(139,92,246,0.15)",
                  border: "1px solid rgba(139,92,246,0.25)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 15,
                }}
              >
                ⚡
              </div>
              <span
                style={{
                  fontFamily: T.fh,
                  fontSize: 17,
                  fontWeight: 700,
                  color: T.text,
                  letterSpacing: "-0.01em",
                }}
              >
                Quick Actions
              </span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {quickActions.map((a) => (
                <button
                  key={a.path}
                  className="dp-action-btn"
                  onClick={() => navigate(a.path)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 16,
                    padding: "16px 18px",
                    width: "100%",
                    background: "rgba(255,255,255,0.025)",
                    border: `1px solid rgba(255,255,255,0.07)`,
                    borderRadius: 16,
                    color: T.text,
                    fontFamily: T.fb,
                    cursor: "pointer",
                    textAlign: "left",
                    transition: "all 0.22s ease",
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
                      width: 3,
                      background: `linear-gradient(to bottom, ${a.color}, ${a.color}44)`,
                      borderRadius: "0 2px 2px 0",
                    }}
                  />
                  <div
                    style={{
                      width: 46,
                      height: 46,
                      borderRadius: 13,
                      flexShrink: 0,
                      background: `linear-gradient(135deg, ${a.glow}, transparent)`,
                      border: `1px solid ${a.color}25`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 20,
                      boxShadow: `0 4px 16px ${a.glow}`,
                    }}
                  >
                    {a.icon}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        fontSize: 14,
                        fontWeight: 600,
                        color: T.text,
                        marginBottom: 3,
                      }}
                    >
                      {a.label}
                    </div>
                    <div style={{ fontSize: 12, color: T.muted }}>{a.sub}</div>
                  </div>
                  <span
                    className="dp-arr"
                    style={{
                      color: T.muted,
                      fontSize: 22,
                      transition: "all .2s",
                      lineHeight: 1,
                    }}
                  >
                    ›
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* ── SCORE OVERVIEW ── */}
          <div
            style={{
              background: T.card,
              border: `1px solid ${T.border}`,
              borderRadius: 24,
              padding: "28px 26px",
              position: "relative",
              overflow: "hidden",
              boxShadow:
                "0 24px 60px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.05)",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: -60,
                right: -60,
                width: 200,
                height: 200,
                borderRadius: "50%",
                background: `radial-gradient(circle, ${rCol}15, transparent 70%)`,
                filter: "blur(40px)",
                pointerEvents: "none",
                transition: "background 0.5s",
              }}
            />

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginBottom: 28,
              }}
            >
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 10,
                  background: "rgba(0,229,255,0.12)",
                  border: "1px solid rgba(0,229,255,0.2)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 15,
                }}
              >
                📈
              </div>
              <span
                style={{
                  fontFamily: T.fh,
                  fontSize: 17,
                  fontWeight: 700,
                  letterSpacing: "-0.01em",
                }}
              >
                Score Overview
              </span>
            </div>

            {loading ? (
              <div
                style={{ display: "flex", flexDirection: "column", gap: 14 }}
              >
                {[70, 55, 80].map((w, i) => (
                  <div
                    key={i}
                    className="dp-shimmer"
                    style={{ height: 14, width: `${w}%` }}
                  />
                ))}
              </div>
            ) : (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 0,
                  flex: 1,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    marginBottom: 24,
                  }}
                >
                  <div
                    style={{ position: "relative", width: 140, height: 140 }}
                  >
                    <div
                      style={{
                        position: "absolute",
                        inset: -8,
                        borderRadius: "50%",
                        background: `radial-gradient(circle, ${rCol}15, transparent 70%)`,
                        animation: "dp-spotlight 3s ease-in-out infinite",
                      }}
                    />
                    <svg
                      style={{ transform: "rotate(-90deg)", display: "block" }}
                      width="140"
                      height="140"
                      viewBox="0 0 140 140"
                    >
                      <circle
                        cx="70"
                        cy="70"
                        r={R}
                        fill="none"
                        stroke="rgba(255,255,255,0.05)"
                        strokeWidth="10"
                      />
                      <circle
                        cx="70"
                        cy="70"
                        r={R}
                        fill="none"
                        stroke={rCol}
                        strokeWidth="10"
                        strokeLinecap="round"
                        strokeDasharray={CIRC}
                        strokeDashoffset={offset}
                        className="dp-ring-fill"
                        style={{ filter: `drop-shadow(0 0 8px ${rCol}88)` }}
                      />
                    </svg>
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <div
                        style={{
                          fontFamily: T.fh,
                          fontSize: 34,
                          fontWeight: 800,
                          lineHeight: 1,
                          color: rCol,
                          textShadow: `0 0 20px ${rCol}88`,
                        }}
                      >
                        {avg}
                      </div>
                      <div
                        style={{
                          fontSize: 10,
                          color: T.muted,
                          marginTop: 3,
                          letterSpacing: "0.08em",
                          fontFamily: T.fm,
                        }}
                      >
                        AVG / 10
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 12,
                    flex: 1,
                  }}
                >
                  {[
                    {
                      label: "Best Score",
                      val: stats?.bestScore ?? 0,
                      max: 10,
                      color: T.green,
                    },
                    {
                      label: "Avg Score",
                      val: stats?.averageScore ?? 0,
                      max: 10,
                      color: T.purple,
                    },
                    {
                      label: "This Week",
                      val: stats?.thisWeek ?? 0,
                      max: Math.max(stats?.totalInterviews, 1),
                      color: T.amber,
                    },
                  ].map((row) => {
                    const pct = Math.min((row.val / row.max) * 100, 100);
                    return (
                      <div key={row.label}>
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            fontSize: 12,
                            marginBottom: 6,
                          }}
                        >
                          <span style={{ color: T.muted, fontFamily: T.fb }}>
                            {row.label}
                          </span>
                          <span
                            style={{
                              color: row.color,
                              fontWeight: 700,
                              fontFamily: T.fm,
                              fontSize: 13,
                            }}
                          >
                            {row.val}
                          </span>
                        </div>
                        <div
                          style={{
                            height: 4,
                            background: "rgba(255,255,255,0.05)",
                            borderRadius: 99,
                            overflow: "hidden",
                          }}
                        >
                          <div
                            className="dp-bar-fill"
                            style={{
                              height: "100%",
                              borderRadius: 99,
                              background: `linear-gradient(90deg, ${row.color}, ${row.color}66)`,
                              width: `${pct}%`,
                              boxShadow: `0 0 6px ${row.color}66`,
                            }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div
                  style={{
                    marginTop: 20,
                    paddingTop: 18,
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <div
                    style={{
                      fontSize: 10,
                      fontWeight: 700,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      color: T.muted,
                      fontFamily: T.fh,
                    }}
                  >
                    Total Sessions
                  </div>
                  <div
                    style={{
                      fontFamily: T.fh,
                      fontSize: 28,
                      fontWeight: 800,
                      color: T.accent,
                      textShadow: `0 0 20px ${T.accent}55`,
                      letterSpacing: "-0.03em",
                    }}
                  >
                    {stats?.totalInterviews ?? 0}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
