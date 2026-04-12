import { useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";

const STYLE_ID = "lp-styles";
function injectStyles() {
  if (document.getElementById(STYLE_ID)) return;
  const el = document.createElement("style");
  el.id = STYLE_ID;
  el.textContent = `
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
    #lp-root*{box-sizing:border-box!important;margin:0;padding:0}

    @keyframes lp-blob1  {0%{transform:scale(1) translate(0,0)}100%{transform:scale(1.2) translate(60px,70px)}}
    @keyframes lp-blob2  {0%{transform:scale(1) translate(0,0)}100%{transform:scale(1.15) translate(-50px,-60px)}}
    @keyframes lp-blob3  {0%{transform:scale(1) translate(0,0)}100%{transform:scale(1.1) translate(40px,-50px)}}
    @keyframes lp-fadeup {from{opacity:0;transform:translateY(30px)}to{opacity:1;transform:translateY(0)}}
    @keyframes lp-fadein {from{opacity:0}to{opacity:1}}
    @keyframes lp-float-a{0%,100%{transform:translateY(0) rotate(0deg)}50%{transform:translateY(-14px) rotate(1deg)}}
    @keyframes lp-float-b{0%,100%{transform:translateY(0) rotate(0deg)}50%{transform:translateY(-10px) rotate(-1deg)}}
    @keyframes lp-float-c{0%,100%{transform:translateY(0) rotate(0deg)}50%{transform:translateY(-18px) rotate(1.5deg)}}
    @keyframes lp-shimmer {0%{background-position:200% 0}100%{background-position:-200% 0}}
    @keyframes lp-pulse-dot{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.45;transform:scale(.75)}}
    @keyframes lp-line    {from{width:0}to{width:100%}}
    @keyframes lp-spin    {to{transform:rotate(360deg)}}
    @keyframes lp-glow    {0%,100%{opacity:.6}50%{opacity:1}}
    @keyframes lp-ticker  {0%{transform:translateX(0)}100%{transform:translateX(-50%)}}
    @keyframes lp-scan    {0%{top:0%}100%{top:100%}}
    @keyframes lp-count   {from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
    @keyframes lp-card-float-0 {0%,100%{transform:translateY(0px) rotate(0deg)} 50%{transform:translateY(-12px) rotate(0.5deg)}}
    @keyframes lp-card-float-1 {0%,100%{transform:translateY(0px) rotate(0deg)} 50%{transform:translateY(-8px) rotate(-0.5deg)}}
    @keyframes lp-card-float-2 {0%,100%{transform:translateY(0px) rotate(0deg)} 50%{transform:translateY(-16px) rotate(0.8deg)}}
    @keyframes lp-card-float-3 {0%,100%{transform:translateY(0px) rotate(0deg)} 50%{transform:translateY(-6px) rotate(-0.3deg)}}
    @keyframes lp-role-in {from{opacity:0;transform:translateY(20px) scale(0.95)} to{opacity:1;transform:translateY(0) scale(1)}}
    @keyframes lp-orb-drift {0%,100%{transform:translate(0,0) scale(1)} 33%{transform:translate(30px,-20px) scale(1.1)} 66%{transform:translate(-20px,15px) scale(0.95)}}
    @keyframes lp-border-glow {0%,100%{opacity:0.4} 50%{opacity:1}}
    @keyframes lp-tag-pulse {0%,100%{box-shadow:0 0 0 0 rgba(0,229,255,0)} 50%{box-shadow:0 0 0 4px rgba(0,229,255,0.1)}}

    #lp-root .lp-hero-tag  {animation:lp-fadeup .6s cubic-bezier(.16,1,.3,1) both}
    #lp-root .lp-hero-h1   {animation:lp-fadeup .7s .08s cubic-bezier(.16,1,.3,1) both}
    #lp-root .lp-hero-sub  {animation:lp-fadeup .7s .16s cubic-bezier(.16,1,.3,1) both}
    #lp-root .lp-hero-cta  {animation:lp-fadeup .7s .24s cubic-bezier(.16,1,.3,1) both}
    #lp-root .lp-hero-stats{animation:lp-fadeup .7s .32s cubic-bezier(.16,1,.3,1) both}
    #lp-root .lp-mockup    {animation:lp-fadein .9s .4s both, lp-float-a 7s 1s ease-in-out infinite}

    #lp-root .lp-nav-btn:hover {
      background:rgba(255,255,255,0.09)!important;
      border-color:rgba(255,255,255,0.2)!important;
      color:#e2e8f0!important;
      transform:translateY(-1px)!important;
    }
    #lp-root .lp-cta-primary:hover {
      transform:translateY(-2px)!important;
      box-shadow:0 16px 40px rgba(0,229,255,0.28)!important;
    }
    #lp-root .lp-cta-secondary:hover {
      background:rgba(255,255,255,0.08)!important;
      border-color:rgba(255,255,255,0.22)!important;
      transform:translateY(-2px)!important;
    }
    #lp-root .lp-feat-card:hover {
      border-color:rgba(255,255,255,0.16)!important;
      transform:translateY(-6px)!important;
      box-shadow:0 24px 60px rgba(0,0,0,0.5)!important;
    }
    #lp-root .lp-step-card:hover {
      border-color:rgba(0,229,255,0.25)!important;
      transform:translateY(-4px)!important;
    }
    #lp-root .lp-ticker-wrap {
      display:flex; gap:0; overflow:hidden; position:relative;
    }
    #lp-root .lp-ticker-wrap::before,
    #lp-root .lp-ticker-wrap::after {
      content:''; position:absolute; top:0; bottom:0; width:80px; z-index:2; pointer-events:none;
    }
    #lp-root .lp-ticker-wrap::before{left:0;background:linear-gradient(90deg,#06080f,transparent)}
    #lp-root .lp-ticker-wrap::after {right:0;background:linear-gradient(-90deg,#06080f,transparent)}
    #lp-root .lp-ticker-track {
      display:flex; gap:0; animation:lp-ticker 28s linear infinite; white-space:nowrap;
    }
    #lp-root .lp-scan-line {
      position:absolute; left:0; right:0; height:1px;
      background:linear-gradient(90deg,transparent,rgba(0,229,255,0.6),transparent);
      animation:lp-scan 3s ease-in-out infinite;
    }
    #lp-root .lp-role-card {
      transition: all 0.35s cubic-bezier(0.16,1,0.3,1) !important;
      cursor: pointer;
    }
    #lp-root .lp-role-card:hover {
      transform: translateY(-10px) scale(1.04) !important;
    }
    #lp-root .lp-role-card.active {
      transform: translateY(-6px) scale(1.02) !important;
    }
    #lp-root .lp-start-btn:hover:not(:disabled) {
      transform: translateY(-2px) !important;
      box-shadow: 0 20px 50px rgba(0,229,255,0.3), 0 0 0 1px rgba(0,229,255,0.3) !important;
    }

    /* ══════════════════════════════════
       MOBILE NAV — hamburger
    ══════════════════════════════════ */
    #lp-root .lp-nav-links { display: flex; align-items: center; gap: 8px; }
    #lp-root .lp-hamburger {
      display: none;
      background: rgba(255,255,255,0.05);
      border: 1px solid rgba(255,255,255,0.08);
      border-radius: 9px;
      color: #e2e8f0;
      font-size: 20px;
      width: 40px; height: 40px;
      cursor: pointer;
      align-items: center; justify-content: center;
      touch-action: manipulation;
    }
    #lp-root .lp-mobile-menu {
      display: none;
      flex-direction: column;
      gap: 8px;
      padding: 16px 20px;
      background: rgba(6,8,15,0.97);
      border-bottom: 1px solid rgba(255,255,255,0.08);
      position: sticky;
      top: 56px;
      z-index: 199;
    }
    #lp-root .lp-mobile-menu.open { display: flex; }
    #lp-root .lp-mobile-menu a,
    #lp-root .lp-mobile-menu button {
      width: 100%;
      padding: 12px 16px;
      text-align: left;
      background: rgba(255,255,255,0.04);
      border: 1px solid rgba(255,255,255,0.08);
      border-radius: 10px;
      color: #e2e8f0;
      font-family: 'DM Sans', sans-serif;
      font-size: 14px;
      cursor: pointer;
      text-decoration: none;
      display: block;
      min-height: 48px;
      touch-action: manipulation;
    }

    /* ══════════════════════════════════
       RESPONSIVE BREAKPOINTS
    ══════════════════════════════════ */

    /* Tablet (≤900px): stack hero, 2-col role grid */
    @media (max-width: 900px) {
      #lp-root .lp-hero-section {
        grid-template-columns: 1fr !important;
        padding: 60px 28px 60px !important;
        gap: 40px !important;
      }
      #lp-root .lp-mockup {
        display: none !important;
      }
      #lp-root .lp-hero-h1 {
        font-size: 42px !important;
      }
      #lp-root .lp-role-grid {
        grid-template-columns: repeat(2, 1fr) !important;
      }
      #lp-root .lp-feat-grid {
        grid-template-columns: 1fr !important;
      }
      #lp-root .lp-steps-grid {
        grid-template-columns: repeat(2, 1fr) !important;
      }
      #lp-root .lp-steps-line { display: none !important; }
      #lp-root .lp-section-pad {
        padding-left: 28px !important;
        padding-right: 28px !important;
      }
      #lp-root .lp-cta-panel {
        flex-direction: column !important;
        align-items: flex-start !important;
        gap: 20px !important;
      }
      #lp-root .lp-cta-panel-btns {
        width: 100%;
        flex-direction: column !important;
      }
      #lp-root .lp-cta-panel-btns button {
        width: 100% !important;
      }
      #lp-root .lp-footer {
        flex-direction: column !important;
        gap: 16px !important;
        text-align: center !important;
        padding: 24px 28px !important;
      }
    }

    /* Mobile (≤600px): full single col, smaller type */
    @media (max-width: 600px) {
      /* Navbar */
      #lp-root .lp-nav-inner {
        padding: 0 16px !important;
        height: 56px !important;
      }
      #lp-root .lp-nav-brand-text { font-size: 17px !important; }
      #lp-root .lp-nav-icon { width: 30px !important; height: 30px !important; }
      #lp-root .lp-nav-links { display: none !important; }
      #lp-root .lp-hamburger { display: flex !important; }

      /* Hero */
      #lp-root .lp-hero-section {
        padding: 40px 16px 48px !important;
      }
      #lp-root .lp-hero-h1 { font-size: 34px !important; }
      #lp-root .lp-hero-sub { font-size: 14px !important; }
      #lp-root .lp-hero-cta {
        flex-direction: column !important;
        gap: 10px !important;
      }
      #lp-root .lp-hero-cta button {
        width: 100% !important;
      }
      #lp-root .lp-hero-stats {
        flex-direction: column !important;
        gap: 16px !important;
      }

      /* Sections */
      #lp-root .lp-section-pad {
        padding-left: 16px !important;
        padding-right: 16px !important;
        padding-bottom: 64px !important;
      }
      #lp-root .lp-section-h2 { font-size: 30px !important; }

      /* Role grid → single col */
      #lp-root .lp-role-grid {
        grid-template-columns: 1fr !important;
        gap: 12px !important;
      }
      /* Disable float animations on mobile (GPU drain) */
      #lp-root .lp-role-card {
        animation: lp-role-in 0.6s cubic-bezier(0.16,1,0.3,1) both !important;
      }

      /* Features */
      #lp-root .lp-feat-grid {
        grid-template-columns: 1fr !important;
        gap: 12px !important;
      }

      /* Steps → single col */
      #lp-root .lp-steps-grid {
        grid-template-columns: 1fr !important;
      }

      /* CTA banner */
      #lp-root .lp-cta-banner-inner { padding: 40px 20px !important; }
      #lp-root .lp-cta-banner-h2 { font-size: 30px !important; }
      #lp-root .lp-cta-banner-btns {
        flex-direction: column !important;
        gap: 10px !important;
      }
      #lp-root .lp-cta-banner-btns button { width: 100% !important; }

      /* Footer */
      #lp-root .lp-footer {
        padding: 20px 16px !important;
        flex-direction: column !important;
        gap: 12px !important;
        text-align: center !important;
      }

      /* Ticker */
      #lp-root .lp-ticker-section { margin-bottom: 64px !important; }

      /* Choose topic section */
      #lp-root .lp-topic-section {
        padding-bottom: 64px !important;
      }
      #lp-root .lp-topic-h2 { font-size: 30px !important; }
    }
  `;
  document.head.appendChild(el);
}

const T = {
  bg: "#06080f",
  card: "#0e1520",
  border: "rgba(255,255,255,0.08)",
  text: "#e2e8f0",
  muted: "rgba(226,232,240,0.42)",
  accent: "#00e5ff",
  purple: "#7c3aed",
  green: "#22d3a5",
  amber: "#f59e0b",
  red: "#f87171",
  fh: "'Syne',sans-serif",
  fb: "'DM Sans',sans-serif",
};

const ROLES = [
  {
    id: "Frontend",
    icon: "🎨",
    label: "Frontend",
    desc: "React, CSS, JS",
    longDesc:
      "Master component architecture, hooks, state management, CSS-in-JS, and modern frontend patterns.",
    color: "#f472b6",
    glow: "rgba(244,114,182,0.2)",
    border: "rgba(244,114,182,0.3)",
    tags: ["React", "CSS", "JavaScript", "TypeScript"],
    difficulty: "Intermediate",
    questions: "120+",
    floatAnim: "lp-card-float-0",
  },
  {
    id: "Backend",
    icon: "⚙️",
    label: "Backend",
    desc: "Node, APIs, DBs",
    longDesc:
      "Deep dive into REST APIs, authentication, databases, microservices, and server optimization.",
    color: "#34d399",
    glow: "rgba(52,211,153,0.2)",
    border: "rgba(52,211,153,0.3)",
    tags: ["Node.js", "REST", "SQL", "MongoDB"],
    difficulty: "Advanced",
    questions: "95+",
    floatAnim: "lp-card-float-1",
  },
  {
    id: "DSA",
    icon: "🧠",
    label: "DSA",
    desc: "Algorithms & Data Structures",
    longDesc:
      "Arrays, trees, graphs, dynamic programming, sorting algorithms and complexity analysis.",
    color: "#60a5fa",
    glow: "rgba(96,165,250,0.2)",
    border: "rgba(96,165,250,0.3)",
    tags: ["Arrays", "Trees", "DP", "Graphs"],
    difficulty: "Hard",
    questions: "200+",
    floatAnim: "lp-card-float-2",
  },
  {
    id: "System Design",
    icon: "🏗️",
    label: "System Design",
    desc: "Architecture & Scalability",
    longDesc:
      "Design distributed systems, load balancers, caching strategies, and scalable architectures.",
    color: "#fbbf24",
    glow: "rgba(251,191,36,0.2)",
    border: "rgba(251,191,36,0.3)",
    tags: ["Distributed", "Caching", "Load Balancing", "Scalability"],
    difficulty: "Expert",
    questions: "60+",
    floatAnim: "lp-card-float-3",
  },
];

const features = [
  {
    icon: "🎤",
    color: T.accent,
    glow: "rgba(0,229,255,0.15)",
    ibg: "rgba(0,229,255,0.1)",
    title: "AI Mock Interviews",
    desc: "Face real interview pressure with our Groq-powered AI that streams questions live, adapts to your level, and gives instant detailed feedback on every answer.",
    tags: ["SSE Streaming", "LLaMA 3.3 70B", "Real-time Feedback"],
  },
  {
    icon: "💻",
    color: "#a78bfa",
    glow: "rgba(167,139,250,0.15)",
    ibg: "rgba(124,58,237,0.12)",
    title: "DSA Practice Arena",
    desc: "Solve curated coding problems inside a full Monaco Editor — the same editor VSCode uses. Filter by difficulty and topic, get AI hints when you're stuck.",
    tags: ["Monaco Editor", "Filter by Topic", "AI Hints"],
  },
  {
    icon: "📊",
    color: T.green,
    glow: "rgba(34,211,165,0.15)",
    ibg: "rgba(34,211,165,0.1)",
    title: "Performance Analytics",
    desc: "Track every interview session with detailed score breakdowns, answer history, and trend graphs. See exactly where you're improving and what needs work.",
    tags: ["Score Tracking", "Session History", "Trend Analysis"],
  },
  {
    icon: "🏆",
    color: T.amber,
    glow: "rgba(245,158,11,0.15)",
    ibg: "rgba(245,158,11,0.1)",
    title: "Smart Progress Engine",
    desc: "Your weekly stats, best scores, and streaks are computed automatically. The more you practice, the smarter your personalized difficulty curve becomes.",
    tags: ["Weekly Stats", "Best Scores", "Adaptive Difficulty"],
  },
];

const steps = [
  {
    n: "01",
    title: "Pick a Topic",
    desc: "Choose from DSA, System Design, React, Node.js and more.",
    color: T.accent,
  },
  {
    n: "02",
    title: "Answer Live Questions",
    desc: "AI streams questions in real-time. You type, speak, or code your answers.",
    color: "#a78bfa",
  },
  {
    n: "03",
    title: "Get Instant Feedback",
    desc: "Every answer is scored and explained. Know your weak spots immediately.",
    color: T.green,
  },
  {
    n: "04",
    title: "Track & Improve",
    desc: "Review your history, spot patterns, and watch your scores climb over time.",
    color: T.amber,
  },
];

const ticker = [
  "AI-Powered Interviews",
  "Real-time Streaming",
  "DSA Practice",
  "Score Analytics",
  "LLaMA 3.3 70B",
  "Monaco Editor",
  "JWT Auth",
  "MERN Stack",
  "Instant Feedback",
  "Session History",
];

const difficultyColor = {
  Intermediate: "#60a5fa",
  Advanced: "#34d399",
  Hard: "#f87171",
  Expert: "#fbbf24",
};

export default function Landing() {
  const navigate = useNavigate();
  const [activeRole, setActiveRole] = useState(null);
  const [hoveredRole, setHoveredRole] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  injectStyles();

  return (
    <div
      id="lp-root"
      style={{
        fontFamily: T.fb,
        background: T.bg,
        color: T.text,
        minHeight: "100vh",
        overflowX: "hidden",
      }}
    >
      {/* ── AMBIENT BG ── */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          zIndex: 0,
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 800,
            height: 800,
            borderRadius: "50%",
            background: T.purple,
            filter: "blur(150px)",
            opacity: 0.17,
            top: -300,
            left: -250,
            animation: "lp-blob1 20s ease-in-out infinite alternate",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 600,
            height: 600,
            borderRadius: "50%",
            background: T.accent,
            filter: "blur(140px)",
            opacity: 0.12,
            bottom: -200,
            right: -200,
            animation: "lp-blob2 16s ease-in-out infinite alternate",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 400,
            height: 400,
            borderRadius: "50%",
            background: T.green,
            filter: "blur(120px)",
            opacity: 0.09,
            top: "40%",
            left: "55%",
            animation: "lp-blob3 22s ease-in-out infinite alternate",
          }}
        />
        <div
          style={{
            position: "fixed",
            inset: 0,
            backgroundImage: `linear-gradient(rgba(255,255,255,0.018) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.018) 1px,transparent 1px)`,
            backgroundSize: "44px 44px",
          }}
        />
      </div>

      {/* ── NAVBAR ── */}
      <nav
        style={{
          position: "sticky",
          top: 0,
          zIndex: 200,
          background: "rgba(6,8,15,0.8)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          borderBottom: `1px solid ${T.border}`,
        }}
      >
        <div
          className="lp-nav-inner"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 48px",
            height: 68,
          }}
        >
          {/* Brand */}
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div
              className="lp-nav-icon"
              style={{
                width: 36,
                height: 36,
                borderRadius: 10,
                background: `linear-gradient(135deg,${T.accent},${T.purple})`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 17,
                flexShrink: 0,
              }}
            >
              ⚡
            </div>
            <span
              className="lp-nav-brand-text"
              style={{
                fontFamily: T.fh,
                fontSize: 20,
                fontWeight: 800,
                background: `linear-gradient(90deg,${T.accent},#a78bfa)`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                letterSpacing: "-0.01em",
              }}
            >
              DevPrep AI
            </span>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 5,
                marginLeft: 4,
              }}
            >
              <div
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: T.green,
                  animation: "lp-pulse-dot 2s ease-in-out infinite",
                }}
              />
              <span
                style={{
                  fontSize: 10,
                  color: T.green,
                  fontWeight: 600,
                  letterSpacing: "0.06em",
                }}
              >
                BETA
              </span>
            </div>
          </div>

          {/* Desktop links */}
          <div
            className="lp-nav-links"
            style={{ display: "flex", alignItems: "center", gap: 8 }}
          >
            {["Features", "How It Works"].map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase().replace(/ /g, "-")}`}
                style={{
                  padding: "7px 16px",
                  background: "transparent",
                  border: `1px solid ${T.border}`,
                  borderRadius: 9,
                  color: T.muted,
                  fontFamily: T.fb,
                  fontSize: 13,
                  fontWeight: 500,
                  cursor: "pointer",
                  textDecoration: "none",
                  transition: "all .2s",
                }}
                className="lp-nav-btn"
              >
                {l}
              </a>
            ))}
            <button
              className="lp-nav-btn"
              onClick={() => navigate("/login")}
              style={{
                padding: "7px 18px",
                background: "transparent",
                border: `1px solid ${T.border}`,
                borderRadius: 9,
                color: T.muted,
                fontFamily: T.fb,
                fontSize: 13,
                fontWeight: 500,
                cursor: "pointer",
                transition: "all .2s",
              }}
            >
              Log In
            </button>
            <button
              onClick={() => navigate("/register")}
              style={{
                padding: "8px 20px",
                background: `linear-gradient(135deg,${T.accent},${T.purple})`,
                border: "none",
                borderRadius: 9,
                color: "#fff",
                fontFamily: T.fh,
                fontSize: 13,
                fontWeight: 700,
                cursor: "pointer",
                transition: "all .22s",
                letterSpacing: "0.02em",
              }}
              className="lp-cta-primary"
            >
              Get Started →
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lp-hamburger"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>

        {/* Mobile menu drawer */}
        <div className={`lp-mobile-menu${menuOpen ? " open" : ""}`}>
          <a href="#features" onClick={() => setMenuOpen(false)}>
            Features
          </a>
          <a href="#how-it-works" onClick={() => setMenuOpen(false)}>
            How It Works
          </a>
          <button
            onClick={() => {
              navigate("/login");
              setMenuOpen(false);
            }}
          >
            Log In
          </button>
          <button
            onClick={() => {
              navigate("/register");
              setMenuOpen(false);
            }}
            style={{
              background: `linear-gradient(135deg,${T.accent},${T.purple}) !important`,
              color: "#fff !important",
            }}
          >
            Get Started Free →
          </button>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section
        className="lp-hero-section lp-section-pad"
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: 1180,
          margin: "0 auto",
          padding: "100px 48px 80px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 60,
          alignItems: "center",
        }}
      >
        <div>
          <div
            className="lp-hero-tag"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "6px 14px",
              background: "rgba(0,229,255,0.08)",
              border: `1px solid rgba(0,229,255,0.2)`,
              borderRadius: 99,
              marginBottom: 24,
              animation: "lp-tag-pulse 3s ease-in-out infinite",
            }}
          >
            <span
              style={{
                fontSize: 11,
                color: T.accent,
                fontWeight: 600,
                letterSpacing: "0.1em",
              }}
            >
              AI-POWERED INTERVIEW PREP
            </span>
            <span
              style={{
                width: 5,
                height: 5,
                borderRadius: "50%",
                background: T.accent,
                animation: "lp-pulse-dot 1.8s ease-in-out infinite",
              }}
            />
          </div>
          <h1
            className="lp-hero-h1"
            style={{
              fontFamily: T.fh,
              fontSize: 56,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.04em",
              margin: "0 0 22px",
            }}
          >
            Crack Every{" "}
            <span
              style={{
                background: `linear-gradient(135deg,${T.accent},#a78bfa,${T.green})`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Interview
            </span>
            <br />
            with Real AI Practice
          </h1>
          <p
            className="lp-hero-sub"
            style={{
              fontSize: 16,
              color: T.muted,
              lineHeight: 1.7,
              maxWidth: 480,
              marginBottom: 36,
            }}
          >
            DevPrep AI gives you live AI mock interviews, a full DSA practice
            arena with Monaco Editor, and deep performance analytics —
            everything you need to go from nervous to confident.
          </p>
          <div
            className="lp-hero-cta"
            style={{ display: "flex", gap: 12, marginBottom: 48 }}
          >
            <button
              onClick={() => navigate("/register")}
              className="lp-cta-primary"
              style={{
                padding: "15px 32px",
                background: `linear-gradient(135deg,${T.accent},${T.purple})`,
                border: "none",
                borderRadius: 12,
                color: "#fff",
                fontFamily: T.fh,
                fontSize: 15,
                fontWeight: 700,
                cursor: "pointer",
                transition: "all .25s",
                letterSpacing: "0.02em",
                minHeight: 48,
                touchAction: "manipulation",
              }}
            >
              Start Practicing Free
            </button>
            <button
              onClick={() => navigate("/login")}
              className="lp-cta-secondary"
              style={{
                padding: "15px 28px",
                background: "rgba(255,255,255,0.05)",
                border: `1px solid ${T.border}`,
                borderRadius: 12,
                color: T.text,
                fontFamily: T.fb,
                fontSize: 14,
                fontWeight: 500,
                cursor: "pointer",
                transition: "all .25s",
                minHeight: 48,
                touchAction: "manipulation",
              }}
            >
              Sign In →
            </button>
          </div>
          <div className="lp-hero-stats" style={{ display: "flex", gap: 32 }}>
            {[
              ["🎤", "AI Questions", "Streamed live"],
              ["💻", "DSA Problems", "With Monaco IDE"],
              ["📊", "Score Analytics", "After every session"],
            ].map(([ic, v, l]) => (
              <div key={v}>
                <div
                  style={{
                    fontFamily: T.fh,
                    fontSize: 18,
                    fontWeight: 800,
                    color: T.text,
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                  }}
                >
                  <span style={{ fontSize: 16 }}>{ic}</span> {v}
                </div>
                <div style={{ fontSize: 11, color: T.muted, marginTop: 3 }}>
                  {l}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* HERO MOCKUP — hidden on mobile via CSS */}
        <div className="lp-mockup" style={{ position: "relative" }}>
          <div
            style={{
              position: "absolute",
              inset: -60,
              borderRadius: "50%",
              background: `radial-gradient(circle,rgba(124,58,237,0.18) 0%,transparent 70%)`,
              pointerEvents: "none",
            }}
          />
          <div
            style={{
              background: T.card,
              border: `1px solid ${T.border}`,
              borderRadius: 20,
              padding: "22px 24px",
              boxShadow:
                "0 30px 80px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.05)",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div className="lp-scan-line" />
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                marginBottom: 20,
              }}
            >
              <div style={{ display: "flex", gap: 5 }}>
                {["#f87171", "#f59e0b", "#22d3a5"].map((c) => (
                  <div
                    key={c}
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: "50%",
                      background: c,
                      opacity: 0.7,
                    }}
                  />
                ))}
              </div>
              <div
                style={{
                  flex: 1,
                  background: "rgba(255,255,255,0.05)",
                  borderRadius: 6,
                  padding: "5px 12px",
                  fontSize: 11,
                  color: T.muted,
                  fontFamily: "monospace",
                }}
              >
                devprep.ai / interview / react
              </div>
            </div>
            <div
              style={{
                background: "rgba(0,229,255,0.07)",
                border: `1px solid rgba(0,229,255,0.18)`,
                borderRadius: 12,
                padding: "14px 16px",
                marginBottom: 14,
              }}
            >
              <div
                style={{
                  fontSize: 10,
                  color: T.accent,
                  fontWeight: 600,
                  letterSpacing: "0.08em",
                  marginBottom: 8,
                }}
              >
                ⚡ AI INTERVIEWER
              </div>
              <div style={{ fontSize: 13, color: T.text, lineHeight: 1.6 }}>
                Explain the difference between{" "}
                <span style={{ color: T.accent }}>useCallback</span> and{" "}
                <span style={{ color: T.accent }}>useMemo</span> in React. When
                would you use each?
              </div>
              <div style={{ display: "flex", gap: 4, marginTop: 10 }}>
                {[0, 0.2, 0.4].map((d) => (
                  <div
                    key={d}
                    style={{
                      width: 5,
                      height: 5,
                      borderRadius: "50%",
                      background: T.accent,
                      animation: `lp-pulse-dot 1.2s ${d}s ease-in-out infinite`,
                    }}
                  />
                ))}
              </div>
            </div>
            <div
              style={{
                background: "rgba(255,255,255,0.03)",
                border: `1px solid ${T.border}`,
                borderRadius: 12,
                padding: "12px 16px",
                marginBottom: 14,
              }}
            >
              <div
                style={{
                  fontSize: 10,
                  color: T.muted,
                  fontWeight: 600,
                  letterSpacing: "0.08em",
                  marginBottom: 6,
                }}
              >
                📝 YOUR ANSWER
              </div>
              <div
                style={{
                  fontSize: 12,
                  color: "rgba(226,232,240,0.7)",
                  lineHeight: 1.6,
                }}
              >
                useCallback memoizes a function reference so it doesn't get
                recreated on every render. useMemo memoizes a computed value...
                <span
                  style={{
                    display: "inline-block",
                    width: 2,
                    height: 13,
                    background: T.accent,
                    marginLeft: 2,
                    animation: "lp-pulse-dot .8s ease-in-out infinite",
                    verticalAlign: "middle",
                  }}
                />
              </div>
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              {[
                { l: "Accuracy", v: "8/10", c: T.green },
                { l: "Clarity", v: "7/10", c: "#a78bfa" },
                { l: "Depth", v: "9/10", c: T.accent },
              ].map((s) => (
                <div
                  key={s.l}
                  style={{
                    flex: 1,
                    background: "rgba(255,255,255,0.03)",
                    borderRadius: 10,
                    padding: "10px 12px",
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      fontFamily: T.fh,
                      fontSize: 18,
                      fontWeight: 800,
                      color: s.c,
                    }}
                  >
                    {s.v}
                  </div>
                  <div style={{ fontSize: 10, color: T.muted, marginTop: 2 }}>
                    {s.l}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div
            style={{
              position: "absolute",
              bottom: -20,
              left: -30,
              background: T.card,
              border: `1px solid ${T.border}`,
              borderRadius: 14,
              padding: "12px 16px",
              boxShadow: "0 12px 32px rgba(0,0,0,0.5)",
              animation: "lp-float-b 6s ease-in-out infinite",
            }}
          >
            <div
              style={{
                fontSize: 10,
                color: T.muted,
                marginBottom: 4,
                letterSpacing: "0.06em",
              }}
            >
              DSA SOLVED
            </div>
            <div
              style={{
                fontFamily: T.fh,
                fontSize: 22,
                fontWeight: 800,
                color: T.amber,
              }}
            >
              47
            </div>
          </div>
          <div
            style={{
              position: "absolute",
              top: -16,
              right: -20,
              background: T.card,
              border: `1px solid rgba(34,211,165,0.25)`,
              borderRadius: 14,
              padding: "10px 16px",
              boxShadow: "0 12px 32px rgba(0,0,0,0.5)",
              animation: "lp-float-c 5s ease-in-out infinite",
            }}
          >
            <div
              style={{
                fontSize: 10,
                color: T.muted,
                marginBottom: 3,
                letterSpacing: "0.06em",
              }}
            >
              AVG SCORE
            </div>
            <div
              style={{
                fontFamily: T.fh,
                fontSize: 22,
                fontWeight: 800,
                color: T.green,
              }}
            >
              8.4<span style={{ fontSize: 12, color: T.muted }}>/10</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── TICKER ── */}
      <div
        className="lp-ticker-section"
        style={{
          position: "relative",
          zIndex: 1,
          borderTop: `1px solid ${T.border}`,
          borderBottom: `1px solid ${T.border}`,
          padding: "14px 0",
          overflow: "hidden",
          margin: "0 0 100px",
        }}
      >
        <div className="lp-ticker-wrap">
          <div className="lp-ticker-track">
            {[...ticker, ...ticker].map((t, i) => (
              <span
                key={i}
                style={{
                  padding: "0 32px",
                  fontSize: 13,
                  color: T.muted,
                  fontWeight: 500,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 12,
                }}
              >
                <span
                  style={{
                    width: 4,
                    height: 4,
                    borderRadius: "50%",
                    background: T.accent,
                    display: "inline-block",
                    opacity: 0.7,
                  }}
                />
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── CHOOSE YOUR INTERVIEW TOPIC ── */}
      <section
        id="choose-topic"
        className="lp-topic-section lp-section-pad"
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: 1180,
          margin: "0 auto",
          padding: "0 48px 120px",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "5px 16px",
              background: "rgba(124,58,237,0.1)",
              border: "1px solid rgba(124,58,237,0.25)",
              borderRadius: 99,
              marginBottom: 20,
            }}
          >
            <span
              style={{
                width: 5,
                height: 5,
                borderRadius: "50%",
                background: T.purple,
                animation: "lp-pulse-dot 1.6s ease-in-out infinite",
              }}
            />
            <span
              style={{
                fontSize: 11,
                color: "#a78bfa",
                fontWeight: 700,
                letterSpacing: "0.12em",
                fontFamily: T.fh,
              }}
            >
              PICK YOUR BATTLEGROUND
            </span>
          </div>
          <h2
            className="lp-topic-h2 lp-section-h2"
            style={{
              fontFamily: T.fh,
              fontSize: 46,
              fontWeight: 800,
              letterSpacing: "-0.04em",
              color: T.text,
              marginBottom: 16,
              lineHeight: 1.08,
            }}
          >
            Choose Your{" "}
            <span
              style={{
                background: `linear-gradient(135deg, ${T.purple}, ${T.accent})`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Interview Track
            </span>
          </h2>
          <p
            style={{
              fontSize: 15,
              color: T.muted,
              maxWidth: 500,
              margin: "0 auto",
              lineHeight: 1.75,
              fontFamily: T.fb,
            }}
          >
            Select a topic below and dive straight into AI-powered mock
            sessions. Each track is curated with role-specific questions and
            real-time scoring.
          </p>
        </div>

        {/* Role cards grid */}
        <div
          className="lp-role-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 20,
            marginBottom: 40,
            position: "relative",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: -80,
              background:
                "radial-gradient(ellipse at center, rgba(124,58,237,0.08) 0%, transparent 70%)",
              pointerEvents: "none",
              zIndex: -1,
            }}
          />
          {ROLES.map((r, i) => {
            const isActive = activeRole === r.id;
            const isHovered = hoveredRole === r.id;
            return (
              <div
                key={r.id}
                className={`lp-role-card${isActive ? " active" : ""}`}
                onClick={() => setActiveRole(isActive ? null : r.id)}
                onMouseEnter={() => setHoveredRole(r.id)}
                onMouseLeave={() => setHoveredRole(null)}
                style={{
                  position: "relative",
                  background: isActive
                    ? `linear-gradient(145deg, ${r.glow.replace("0.2", "0.15")}, rgba(14,21,32,0.98))`
                    : "linear-gradient(145deg, rgba(14,21,32,0.95), rgba(10,14,24,0.98))",
                  border: isActive
                    ? `1px solid ${r.border}`
                    : isHovered
                      ? `1px solid ${r.color}55`
                      : `1px solid ${T.border}`,
                  borderRadius: 24,
                  padding: "28px 22px 24px",
                  boxShadow: isActive
                    ? `0 20px 60px ${r.glow}, 0 0 0 1px ${r.color}22, inset 0 1px 0 ${r.color}22`
                    : isHovered
                      ? `0 16px 40px rgba(0,0,0,0.5), 0 0 0 1px ${r.color}15`
                      : "0 4px 20px rgba(0,0,0,0.4)",
                  overflow: "hidden",
                  animation: `lp-role-in 0.6s ${0.08 * i}s cubic-bezier(0.16,1,0.3,1) both, ${r.floatAnim} ${6 + i}s ${i * 0.5}s ease-in-out infinite`,
                }}
              >
                {isActive && (
                  <div
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      right: 0,
                      height: 2,
                      background: `linear-gradient(90deg, transparent, ${r.color}, transparent)`,
                      animation: "lp-border-glow 2s ease-in-out infinite",
                    }}
                  />
                )}
                <div
                  style={{
                    position: "absolute",
                    top: -30,
                    right: -30,
                    width: 100,
                    height: 100,
                    borderRadius: "50%",
                    background: `radial-gradient(circle, ${r.glow}, transparent 70%)`,
                    pointerEvents: "none",
                    opacity: isActive || isHovered ? 1 : 0.4,
                    transition: "opacity 0.3s",
                  }}
                />
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: 18,
                    background: `linear-gradient(135deg, ${r.color}20, ${r.color}08)`,
                    border: `1px solid ${r.color}33`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 26,
                    marginBottom: 18,
                    boxShadow: isActive ? `0 8px 24px ${r.color}30` : "none",
                    transition: "all 0.3s ease",
                  }}
                >
                  {r.icon}
                </div>
                <div
                  style={{
                    fontFamily: T.fh,
                    fontSize: 17,
                    fontWeight: 800,
                    color: isActive ? "#fff" : T.text,
                    marginBottom: 6,
                    letterSpacing: "-0.02em",
                    transition: "color 0.3s",
                  }}
                >
                  {r.label}
                </div>
                <div
                  style={{
                    fontSize: 12,
                    color: isActive ? r.color : T.muted,
                    marginBottom: 14,
                    fontWeight: 500,
                    transition: "color 0.3s",
                  }}
                >
                  {r.desc}
                </div>
                <div
                  style={{
                    fontSize: 12,
                    color: T.muted,
                    lineHeight: 1.65,
                    marginBottom: 18,
                    fontFamily: T.fb,
                    maxHeight: isActive || isHovered ? "80px" : "0px",
                    overflow: "hidden",
                    transition: "max-height 0.35s ease, opacity 0.3s ease",
                    opacity: isActive || isHovered ? 1 : 0,
                  }}
                >
                  {r.longDesc}
                </div>
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 5,
                    marginBottom: 16,
                  }}
                >
                  {r.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        fontSize: 10,
                        padding: "3px 8px",
                        borderRadius: 99,
                        background: `${r.color}12`,
                        color: r.color,
                        border: `1px solid ${r.color}25`,
                        fontWeight: 600,
                        letterSpacing: "0.04em",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    borderTop: `1px solid ${isActive ? r.color + "22" : T.border}`,
                    paddingTop: 14,
                    transition: "border-color 0.3s",
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontSize: 16,
                        fontWeight: 800,
                        color: r.color,
                        fontFamily: T.fh,
                      }}
                    >
                      {r.questions}
                    </div>
                    <div style={{ fontSize: 10, color: T.muted, marginTop: 1 }}>
                      Questions
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div
                      style={{
                        fontSize: 11,
                        fontWeight: 700,
                        color: difficultyColor[r.difficulty] || T.muted,
                        padding: "2px 8px",
                        background: `${difficultyColor[r.difficulty]}15`,
                        borderRadius: 99,
                        border: `1px solid ${difficultyColor[r.difficulty]}30`,
                      }}
                    >
                      {r.difficulty}
                    </div>
                  </div>
                </div>
                {isActive && (
                  <div
                    style={{
                      position: "absolute",
                      top: 14,
                      right: 14,
                      width: 20,
                      height: 20,
                      borderRadius: "50%",
                      background: r.color,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 11,
                      boxShadow: `0 0 12px ${r.color}88`,
                    }}
                  >
                    ✓
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* CTA panel */}
        <div
          className="lp-cta-panel"
          style={{
            background: activeRole
              ? `linear-gradient(135deg, ${ROLES.find((r) => r.id === activeRole)?.glow || "rgba(124,58,237,0.1)"}, rgba(14,21,32,0.98))`
              : "rgba(14,21,32,0.7)",
            border: activeRole
              ? `1px solid ${ROLES.find((r) => r.id === activeRole)?.border || T.border}`
              : `1px solid ${T.border}`,
            borderRadius: 20,
            padding: "28px 32px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 24,
            transition: "all 0.4s ease",
            boxShadow: activeRole
              ? `0 20px 60px ${ROLES.find((r) => r.id === activeRole)?.glow}`
              : "none",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {activeRole && (
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: 2,
                background: `linear-gradient(90deg, transparent, ${ROLES.find((r) => r.id === activeRole)?.color}, transparent)`,
              }}
            />
          )}
          <div style={{ flex: 1 }}>
            {activeRole ? (
              <>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    marginBottom: 6,
                  }}
                >
                  <span style={{ fontSize: 22 }}>
                    {ROLES.find((r) => r.id === activeRole)?.icon}
                  </span>
                  <span
                    style={{
                      fontFamily: T.fh,
                      fontSize: 18,
                      fontWeight: 800,
                      color: "#fff",
                    }}
                  >
                    Ready for{" "}
                    <span
                      style={{
                        color: ROLES.find((r) => r.id === activeRole)?.color,
                      }}
                    >
                      {activeRole}
                    </span>{" "}
                    Interview?
                  </span>
                </div>
                <p
                  style={{
                    fontSize: 13,
                    color: T.muted,
                    fontFamily: T.fb,
                    lineHeight: 1.6,
                  }}
                >
                  Your AI interviewer is ready —{" "}
                  {ROLES.find((r) => r.id === activeRole)?.questions} questions,
                  real-time feedback, instant scoring.
                </p>
              </>
            ) : (
              <>
                <div
                  style={{
                    fontFamily: T.fh,
                    fontSize: 16,
                    fontWeight: 700,
                    color: T.muted,
                    marginBottom: 4,
                  }}
                >
                  👆 Select a topic above to begin
                </div>
                <p
                  style={{
                    fontSize: 13,
                    color: "rgba(226,232,240,0.25)",
                    fontFamily: T.fb,
                  }}
                >
                  Each track comes with curated questions and AI-powered
                  real-time evaluation.
                </p>
              </>
            )}
          </div>
          <div
            className="lp-cta-panel-btns"
            style={{ display: "flex", gap: 10, flexShrink: 0 }}
          >
            <button
              className="lp-start-btn"
              onClick={() =>
                activeRole && navigate(`/interview?role=${activeRole}`)
              }
              disabled={!activeRole}
              style={{
                padding: "14px 32px",
                minHeight: 48,
                touchAction: "manipulation",
                background: activeRole
                  ? `linear-gradient(135deg, ${ROLES.find((r) => r.id === activeRole)?.color}, ${T.purple})`
                  : "rgba(255,255,255,0.05)",
                border: activeRole ? "none" : `1px solid ${T.border}`,
                borderRadius: 12,
                color: activeRole ? "#fff" : T.muted,
                fontFamily: T.fh,
                fontSize: 14,
                fontWeight: 700,
                cursor: activeRole ? "pointer" : "not-allowed",
                transition: "all 0.3s ease",
                letterSpacing: "0.03em",
                boxShadow: activeRole
                  ? `0 8px 28px ${ROLES.find((r) => r.id === activeRole)?.glow}`
                  : "none",
                position: "relative",
                overflow: "hidden",
              }}
            >
              {activeRole ? (
                <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  🚀 Start Interview
                </span>
              ) : (
                "Select a Topic"
              )}
            </button>
            {activeRole && (
              <button
                onClick={() => navigate("/register")}
                className="lp-cta-secondary"
                style={{
                  padding: "14px 20px",
                  minHeight: 48,
                  touchAction: "manipulation",
                  background: "rgba(255,255,255,0.05)",
                  border: `1px solid ${T.border}`,
                  borderRadius: 12,
                  color: T.text,
                  fontFamily: T.fb,
                  fontSize: 13,
                  cursor: "pointer",
                  transition: "all .25s",
                }}
              >
                Create Free Account →
              </button>
            )}
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section
        id="features"
        className="lp-section-pad"
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: 1180,
          margin: "0 auto",
          padding: "0 48px 100px",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <div
            style={{
              fontFamily: T.fh,
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.18em",
              color: T.accent,
              marginBottom: 14,
              textTransform: "uppercase",
            }}
          >
            What You Get
          </div>
          <h2
            className="lp-section-h2"
            style={{
              fontFamily: T.fh,
              fontSize: 42,
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: T.text,
              margin: "0 0 16px",
            }}
          >
            Everything to Land the{" "}
            <span
              style={{
                background: `linear-gradient(90deg,${T.accent},#a78bfa)`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Job
            </span>
          </h2>
          <p
            style={{
              fontSize: 15,
              color: T.muted,
              maxWidth: 520,
              margin: "0 auto",
              lineHeight: 1.7,
            }}
          >
            From your first mock interview to tracking months of progress —
            DevPrep AI is the only platform built end-to-end for serious job
            seekers.
          </p>
        </div>
        <div
          className="lp-feat-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2,1fr)",
            gap: 20,
          }}
        >
          {features.map((f, i) => (
            <div
              key={i}
              className="lp-feat-card"
              style={{
                background: T.card,
                border: `1px solid ${T.border}`,
                borderRadius: 20,
                padding: "28px 26px",
                position: "relative",
                overflow: "hidden",
                cursor: "default",
                transition: "all .28s cubic-bezier(.16,1,.3,1)",
                boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: 2,
                  background: `linear-gradient(90deg,${f.color},transparent)`,
                  borderRadius: "20px 20px 0 0",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  top: -50,
                  left: -50,
                  width: 160,
                  height: 160,
                  borderRadius: "50%",
                  background: f.glow,
                  filter: "blur(50px)",
                  pointerEvents: "none",
                }}
              />
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 14,
                  background: f.ibg,
                  border: `1px solid ${T.border}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 22,
                  marginBottom: 18,
                }}
              >
                {f.icon}
              </div>
              <h3
                style={{
                  fontFamily: T.fh,
                  fontSize: 20,
                  fontWeight: 700,
                  color: T.text,
                  marginBottom: 10,
                  letterSpacing: "-0.02em",
                }}
              >
                {f.title}
              </h3>
              <p
                style={{
                  fontSize: 13,
                  color: T.muted,
                  lineHeight: 1.75,
                  marginBottom: 18,
                }}
              >
                {f.desc}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
                {f.tags.map((tag) => (
                  <span
                    key={tag}
                    style={{
                      fontSize: 11,
                      padding: "4px 10px",
                      borderRadius: 99,
                      background: `rgba(${f.color === T.accent ? "0,229,255" : f.color === "#a78bfa" ? "167,139,250" : f.color === T.green ? "34,211,165" : "245,158,11"},0.1)`,
                      color: f.color,
                      border: `1px solid ${f.color}33`,
                      fontWeight: 500,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section
        id="how-it-works"
        className="lp-section-pad"
        style={{ position: "relative", zIndex: 1, padding: "0 48px 100px" }}
      >
        <div style={{ maxWidth: 1180, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <div
              style={{
                fontFamily: T.fh,
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.18em",
                color: T.purple,
                marginBottom: 14,
                textTransform: "uppercase",
              }}
            >
              Simple Process
            </div>
            <h2
              className="lp-section-h2"
              style={{
                fontFamily: T.fh,
                fontSize: 42,
                fontWeight: 800,
                letterSpacing: "-0.03em",
                color: T.text,
              }}
            >
              Go from Zero to{" "}
              <span
                style={{
                  background: `linear-gradient(90deg,${T.purple},${T.accent})`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Offer-Ready
              </span>
            </h2>
          </div>
          <div style={{ position: "relative" }}>
            <div
              className="lp-steps-line"
              style={{
                position: "absolute",
                top: 40,
                left: "calc(12.5% + 20px)",
                right: "calc(12.5% + 20px)",
                height: 1,
                background: `linear-gradient(90deg,${T.accent},${T.purple},${T.green},${T.amber})`,
                opacity: 0.3,
                zIndex: 0,
              }}
            />
            <div
              className="lp-steps-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4,1fr)",
                gap: 20,
                position: "relative",
                zIndex: 1,
              }}
            >
              {steps.map((s, i) => (
                <div
                  key={i}
                  className="lp-step-card"
                  style={{
                    background: T.card,
                    border: `1px solid ${T.border}`,
                    borderRadius: 18,
                    padding: "28px 22px",
                    textAlign: "center",
                    transition: "all .25s",
                    position: "relative",
                  }}
                >
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: "50%",
                      background: `rgba(${s.color === T.accent ? "0,229,255" : s.color === "#a78bfa" ? "167,139,250" : s.color === T.green ? "34,211,165" : "245,158,11"},0.12)`,
                      border: `1px solid ${s.color}44`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      margin: "0 auto 18px",
                      position: "relative",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: T.fh,
                        fontSize: 13,
                        fontWeight: 800,
                        color: s.color,
                      }}
                    >
                      {s.n}
                    </span>
                  </div>
                  <h4
                    style={{
                      fontFamily: T.fh,
                      fontSize: 16,
                      fontWeight: 700,
                      color: T.text,
                      marginBottom: 10,
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {s.title}
                  </h4>
                  <p style={{ fontSize: 12, color: T.muted, lineHeight: 1.7 }}>
                    {s.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section
        className="lp-section-pad"
        style={{ position: "relative", zIndex: 1, padding: "0 48px 100px" }}
      >
        <div style={{ maxWidth: 1180, margin: "0 auto" }}>
          <div
            style={{
              padding: 1,
              borderRadius: 24,
              background: `linear-gradient(135deg,rgba(0,229,255,0.4),rgba(124,58,237,0.4),rgba(34,211,165,0.3))`,
            }}
          >
            <div
              className="lp-cta-banner-inner"
              style={{
                background: "#0b1220",
                borderRadius: 23,
                padding: "60px 48px",
                textAlign: "center",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: -100,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: 600,
                  height: 300,
                  borderRadius: "50%",
                  background: T.purple,
                  filter: "blur(120px)",
                  opacity: 0.18,
                  pointerEvents: "none",
                }}
              />
              <div
                style={{
                  fontFamily: T.fh,
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: "0.18em",
                  color: T.accent,
                  marginBottom: 16,
                  textTransform: "uppercase",
                }}
              >
                Start Today — It's Free
              </div>
              <h2
                className="lp-cta-banner-h2"
                style={{
                  fontFamily: T.fh,
                  fontSize: 44,
                  fontWeight: 800,
                  letterSpacing: "-0.03em",
                  color: T.text,
                  marginBottom: 16,
                  position: "relative",
                }}
              >
                Your dream job is one
                <br />
                <span
                  style={{
                    background: `linear-gradient(90deg,${T.accent},#a78bfa,${T.green})`,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  practice session away
                </span>
              </h2>
              <p
                style={{
                  fontSize: 15,
                  color: T.muted,
                  maxWidth: 440,
                  margin: "0 auto 36px",
                  lineHeight: 1.7,
                  position: "relative",
                }}
              >
                Join DevPrep AI and build the confidence to walk into any
                interview knowing you're ready.
              </p>
              <div
                className="lp-cta-banner-btns"
                style={{
                  display: "flex",
                  gap: 12,
                  justifyContent: "center",
                  position: "relative",
                }}
              >
                <button
                  onClick={() => navigate("/register")}
                  className="lp-cta-primary"
                  style={{
                    padding: "16px 40px",
                    minHeight: 52,
                    touchAction: "manipulation",
                    background: `linear-gradient(135deg,${T.accent},${T.purple})`,
                    border: "none",
                    borderRadius: 12,
                    color: "#fff",
                    fontFamily: T.fh,
                    fontSize: 15,
                    fontWeight: 700,
                    cursor: "pointer",
                    transition: "all .25s",
                    letterSpacing: "0.02em",
                  }}
                >
                  Create Free Account →
                </button>
                <button
                  onClick={() => navigate("/login")}
                  className="lp-cta-secondary"
                  style={{
                    padding: "16px 32px",
                    minHeight: 52,
                    touchAction: "manipulation",
                    background: "rgba(255,255,255,0.05)",
                    border: `1px solid ${T.border}`,
                    borderRadius: 12,
                    color: T.text,
                    fontFamily: T.fb,
                    fontSize: 14,
                    cursor: "pointer",
                    transition: "all .25s",
                  }}
                >
                  I Already Have an Account
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer
        className="lp-footer"
        style={{
          position: "relative",
          zIndex: 1,
          borderTop: `1px solid ${T.border}`,
          padding: "28px 48px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: 8,
              background: `linear-gradient(135deg,${T.accent},${T.purple})`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 13,
            }}
          >
            ⚡
          </div>
          <span
            style={{
              fontFamily: T.fh,
              fontSize: 15,
              fontWeight: 800,
              background: `linear-gradient(90deg,${T.accent},#a78bfa)`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            DevPrep AI
          </span>
        </div>
        <div style={{ fontSize: 12, color: T.muted }}>
          Built with MERN + Groq + LLaMA 3.3 70B
        </div>
        <div style={{ display: "flex", gap: 16 }}>
          {["Log In", "Sign Up"].map((l) => (
            <button
              key={l}
              onClick={() => navigate(l === "Log In" ? "/login" : "/register")}
              style={{
                fontSize: 12,
                color: T.muted,
                background: "none",
                border: "none",
                cursor: "pointer",
                fontFamily: T.fb,
                transition: "color .2s",
                minHeight: 40,
                touchAction: "manipulation",
              }}
              onMouseEnter={(e) => (e.target.style.color = T.text)}
              onMouseLeave={(e) => (e.target.style.color = T.muted)}
            >
              {l}
            </button>
          ))}
        </div>
      </footer>
    </div>
  );
}
