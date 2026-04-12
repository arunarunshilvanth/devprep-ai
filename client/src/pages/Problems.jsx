import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Editor from "@monaco-editor/react";
import { useAuth } from "../context/AuthContext";
import problems from "../data/problems.js";

function Problems() {
  const navigate = useNavigate();
  const { token } = useAuth();

  const [selected, setSelected] = useState(null);
  const [code, setCode] = useState("");
  const [hint, setHint] = useState("");
  const [hinting, setHinting] = useState(false);
  const [filterDiff, setFilterDiff] = useState("all");
  const [filterCat, setFilterCat] = useState("all");
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("problem"); // "problem" | "editor" — mobile only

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
          body: JSON.stringify({ description: selected.description, code }),
        },
      );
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
            setHint((prev) => prev + line.replace("data: ", ""));
          }
        }
      }
    } catch (err) {
      console.error("Hint error:", err);
    } finally {
      setHinting(false);
    }
  };

  const diffColor = (d) => {
    if (d === "Easy")
      return {
        color: "#22d3a5",
        bg: "rgba(34,211,165,0.1)",
        border: "rgba(34,211,165,0.25)",
      };
    if (d === "Medium")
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

  const categories = [
    "all",
    ...Array.from(new Set(problems.map((p) => p.category))),
  ];
  const difficulties = ["all", "Easy", "Medium", "Hard"];

  const filtered = problems.filter((p) => {
    const matchDiff = filterDiff === "all" || p.difficulty === filterDiff;
    const matchCat = filterCat === "all" || p.category === filterCat;
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase());
    return matchDiff && matchCat && matchSearch;
  });

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&family=JetBrains+Mono:wght@400;500&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        :root {
          --bg:      #060810;
          --surface: #0d1117;
          --card:    #111827;
          --card2:   #0f1723;
          --border:  rgba(255,255,255,0.07);
          --accent:  #00e5ff;
          --accent2: #7c3aed;
          --text:    #e2e8f0;
          --muted:   rgba(226,232,240,0.4);
          --green:   #22d3a5;
          --amber:   #f59e0b;
          --red:     #f87171;
        }

        .pb-root {
          font-family: 'DM Sans', sans-serif;
          background: var(--bg);
          color: var(--text);
          min-height: 100vh;
          position: relative;
          overflow-x: hidden;
        }

        /* ── BG ── */
        .pb-bg { position: fixed; inset: 0; pointer-events: none; z-index: 0; }
        .pb-blob {
          position: absolute; border-radius: 50%;
          filter: blur(120px); opacity: 0.14;
          animation: pbBlob 18s ease-in-out infinite alternate;
        }
        .pb-blob-1 { width: 600px; height: 600px; background: var(--accent2); top: -200px; left: -200px; }
        .pb-blob-2 { width: 400px; height: 400px; background: var(--accent); bottom: -100px; right: -100px; animation-delay: -8s; }
        @keyframes pbBlob {
          0%   { transform: scale(1) translate(0,0); }
          100% { transform: scale(1.12) translate(30px,25px); }
        }
        .pb-grid-bg {
          position: fixed; inset: 0; pointer-events: none; z-index: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.018) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.018) 1px, transparent 1px);
          background-size: 44px 44px;
        }

        /* ── NAVBAR ── */
        .pb-nav {
          position: sticky; top: 0; z-index: 100;
          display: flex; align-items: center; justify-content: space-between;
          padding: 0 40px; height: 64px;
          background: rgba(6,8,16,0.8);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--border);
        }
        .pb-nav-brand {
          font-family: 'Syne', sans-serif;
          font-size: 20px; font-weight: 800;
          display: flex; align-items: center; gap: 10px;
        }
        .pb-nav-icon {
          width: 32px; height: 32px;
          background: linear-gradient(135deg, var(--accent), var(--accent2));
          border-radius: 8px;
          display: flex; align-items: center; justify-content: center; font-size: 15px;
        }
        .pb-nav-title {
          background: linear-gradient(90deg, var(--accent), #a78bfa);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
        }
        .pb-back-btn {
          display: flex; align-items: center; gap: 8px;
          padding: 8px 18px;
          background: rgba(255,255,255,0.04);
          border: 1px solid var(--border);
          border-radius: 10px;
          color: var(--muted);
          font-family: 'DM Sans', sans-serif;
          font-size: 13px; font-weight: 500;
          cursor: pointer; transition: all 0.2s;
          min-height: 40px;
          touch-action: manipulation;
        }
        .pb-back-btn:hover { background: rgba(255,255,255,0.08); color: var(--text); transform: translateX(-2px); }

        /* ── MAIN ── */
        .pb-main {
          position: relative; z-index: 1;
          max-width: 1200px; margin: 0 auto;
          padding: 44px 28px 80px;
        }

        /* ── LIST VIEW ── */
        .pb-header {
          margin-bottom: 32px;
          animation: pbFadeUp 0.7s cubic-bezier(0.16,1,0.3,1) both;
        }
        .pb-eyebrow {
          font-family: 'Syne', sans-serif;
          font-size: 11px; font-weight: 600;
          letter-spacing: 0.16em; text-transform: uppercase;
          color: var(--accent); margin-bottom: 10px;
        }
        .pb-title {
          font-family: 'Syne', sans-serif;
          font-size: 36px; font-weight: 800;
          letter-spacing: -0.03em; line-height: 1.1;
        }
        .pb-title span {
          background: linear-gradient(90deg, var(--accent), #a78bfa);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
        }
        .pb-subtitle { font-size: 14px; color: var(--muted); margin-top: 8px; }

        /* ── SEARCH + FILTERS ── */
        .pb-controls {
          display: flex; align-items: center; gap: 10px; flex-wrap: wrap;
          margin-bottom: 28px;
          animation: pbFadeUp 0.7s 0.07s cubic-bezier(0.16,1,0.3,1) both;
        }
        .pb-search {
          flex: 1; min-width: 200px;
          padding: 10px 16px 10px 40px;
          background: var(--card);
          border: 1px solid var(--border);
          border-radius: 10px;
          color: var(--text);
          font-family: 'DM Sans', sans-serif;
          font-size: 16px; /* 16px prevents iOS zoom */
          outline: none;
          transition: border-color 0.25s;
        }
        .pb-search::placeholder { color: var(--muted); }
        .pb-search:focus { border-color: rgba(0,229,255,0.35); }
        .pb-search-wrap { position: relative; flex: 1; min-width: 200px; }
        .pb-search-icon {
          position: absolute; left: 13px; top: 50%; transform: translateY(-50%);
          color: var(--muted); pointer-events: none; font-size: 14px;
        }
        .pb-filter-select {
          padding: 10px 14px;
          background: var(--card);
          border: 1px solid var(--border);
          border-radius: 10px;
          color: var(--text);
          font-family: 'DM Sans', sans-serif;
          font-size: 13px;
          cursor: pointer; outline: none;
          transition: border-color 0.2s;
          min-height: 42px;
          touch-action: manipulation;
        }
        .pb-filter-select:focus { border-color: rgba(0,229,255,0.35); }
        .pb-result-count {
          font-size: 12px; color: var(--muted);
          background: var(--card); border: 1px solid var(--border);
          padding: 6px 14px; border-radius: 99px; white-space: nowrap;
        }

        /* ── PROBLEM GRID ── */
        .pb-grid-list {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 14px;
        }
        .pb-problem-card {
          background: var(--card);
          border: 1px solid var(--border);
          border-radius: 16px;
          padding: 22px 20px;
          cursor: pointer;
          transition: all 0.22s;
          position: relative; overflow: hidden;
          animation: pbFadeUp 0.6s cubic-bezier(0.16,1,0.3,1) both;
          touch-action: manipulation;
        }
        .pb-problem-card::before {
          content: '';
          position: absolute; top: 0; left: 0; right: 0; height: 2px;
          border-radius: 16px 16px 0 0;
          opacity: 0; transition: opacity 0.25s;
        }
        .pb-problem-card:hover {
          transform: translateY(-4px);
          border-color: rgba(255,255,255,0.13);
          box-shadow: 0 16px 40px rgba(0,0,0,0.4);
        }
        .pb-problem-card:hover::before { opacity: 1; }
        .pb-problem-card.easy::before   { background: linear-gradient(90deg, var(--green), transparent); }
        .pb-problem-card.medium::before { background: linear-gradient(90deg, var(--amber), transparent); }
        .pb-problem-card.hard::before   { background: linear-gradient(90deg, var(--red),   transparent); }

        .pb-card-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; margin-bottom: 12px; }
        .pb-card-num {
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px; color: var(--muted);
          background: rgba(255,255,255,0.05);
          padding: 3px 8px; border-radius: 6px;
          border: 1px solid var(--border);
        }
        .pb-diff-badge {
          font-size: 11px; font-weight: 600;
          padding: 3px 10px; border-radius: 99px; border: 1px solid;
          letter-spacing: 0.04em; white-space: nowrap;
        }
        .pb-card-title {
          font-family: 'Syne', sans-serif;
          font-size: 15px; font-weight: 700;
          margin-bottom: 6px; line-height: 1.3;
        }
        .pb-card-cat {
          font-size: 12px; color: var(--muted);
          display: flex; align-items: center; gap: 6px;
        }
        .pb-card-cat-dot {
          width: 6px; height: 6px; border-radius: 50%;
          background: var(--accent2);
        }
        .pb-card-arrow {
          margin-top: 14px;
          font-size: 12px; color: var(--muted);
          display: flex; align-items: center; gap: 4px;
          transition: color 0.2s, gap 0.2s;
        }
        .pb-problem-card:hover .pb-card-arrow { color: var(--accent); gap: 8px; }

        /* ── DETAIL VIEW ── */
        .pb-detail {
          display: grid;
          grid-template-columns: 380px 1fr;
          gap: 20px;
          align-items: start;
          animation: pbFadeUp 0.6s cubic-bezier(0.16,1,0.3,1) both;
        }

        /* Mobile tabs (hidden on desktop) */
        .pb-mobile-tabs { display: none; }

        /* LEFT PANEL */
        .pb-left-panel {
          display: flex; flex-direction: column; gap: 14px;
          position: sticky; top: 84px;
        }
        .pb-panel {
          background: var(--card);
          border: 1px solid var(--border);
          border-radius: 18px;
          padding: 22px;
          position: relative; overflow: hidden;
        }
        .pb-panel-label {
          font-size: 10px; font-weight: 600; letter-spacing: 0.14em;
          text-transform: uppercase; color: var(--muted);
          margin-bottom: 12px;
          display: flex; align-items: center; gap: 8px;
        }
        .pb-panel-label::after {
          content: ''; flex: 1; height: 1px; background: var(--border);
        }

        .pb-detail-title {
          font-family: 'Syne', sans-serif;
          font-size: 22px; font-weight: 800;
          letter-spacing: -0.02em; margin-bottom: 12px;
          line-height: 1.2;
        }
        .pb-detail-badges { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-bottom: 18px; }

        .pb-desc-text {
          font-size: 13px; line-height: 1.75;
          color: rgba(226,232,240,0.85);
        }

        .pb-example-box {
          background: rgba(255,255,255,0.03);
          border: 1px solid var(--border);
          border-radius: 10px;
          padding: 14px 16px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 12px; line-height: 1.7;
          color: rgba(226,232,240,0.75);
          white-space: pre-wrap; word-break: break-word;
        }

        /* RIGHT PANEL */
        .pb-right-panel { display: flex; flex-direction: column; gap: 14px; }

        .pb-editor-wrap {
          background: var(--card2);
          border: 1px solid var(--border);
          border-radius: 18px;
          overflow: hidden;
        }
        .pb-editor-header {
          display: flex; align-items: center; justify-content: space-between;
          padding: 12px 18px;
          border-bottom: 1px solid var(--border);
        }
        .pb-editor-dots { display: flex; gap: 6px; }
        .pb-editor-dot { width: 10px; height: 10px; border-radius: 50%; }
        .pb-editor-lang {
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px; color: var(--muted);
          background: rgba(255,255,255,0.05);
          padding: 3px 10px; border-radius: 6px;
          border: 1px solid var(--border);
        }

        /* HINT BUTTON */
        .pb-hint-btn {
          display: flex; align-items: center; justify-content: center; gap: 10px;
          width: 100%; padding: 14px;
          background: linear-gradient(135deg, rgba(124,58,237,0.3), rgba(0,229,255,0.15));
          border: 1px solid rgba(124,58,237,0.35);
          border-radius: 12px;
          color: var(--text);
          font-family: 'DM Sans', sans-serif;
          font-size: 14px; font-weight: 500;
          cursor: pointer;
          transition: all 0.25s;
          position: relative; overflow: hidden;
          min-height: 48px;
          touch-action: manipulation;
        }
        .pb-hint-btn:hover:not(:disabled) {
          background: linear-gradient(135deg, rgba(124,58,237,0.45), rgba(0,229,255,0.25));
          border-color: rgba(124,58,237,0.55);
          transform: translateY(-1px);
          box-shadow: 0 8px 28px rgba(124,58,237,0.25);
        }
        .pb-hint-btn:disabled { opacity: 0.6; cursor: not-allowed; }

        .pb-spinner {
          width: 15px; height: 15px;
          border: 2px solid rgba(255,255,255,0.2);
          border-top-color: var(--accent);
          border-radius: 50%;
          animation: pbSpin 0.7s linear infinite;
        }
        @keyframes pbSpin { to { transform: rotate(360deg); } }

        .pb-hint-box {
          background: var(--card);
          border: 1px solid rgba(0,229,255,0.18);
          border-radius: 16px;
          padding: 20px 22px;
          animation: pbFadeUp 0.5s cubic-bezier(0.16,1,0.3,1) both;
        }
        .pb-hint-header {
          font-family: 'Syne', sans-serif;
          font-size: 13px; font-weight: 700;
          color: var(--accent);
          margin-bottom: 12px;
          display: flex; align-items: center; gap: 8px;
        }
        .pb-hint-dot {
          width: 6px; height: 6px; border-radius: 50%;
          background: var(--accent);
          animation: pbPulse 1.2s ease-in-out infinite;
        }
        @keyframes pbPulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50%       { opacity: 0.4; transform: scale(0.7); }
        }
        .pb-hint-text {
          font-size: 13px; line-height: 1.75;
          color: rgba(226,232,240,0.85);
          white-space: pre-wrap;
        }

        .pb-cursor {
          display: inline-block;
          width: 2px; height: 14px;
          background: var(--accent);
          margin-left: 2px; vertical-align: middle;
          animation: pbBlink 0.8s steps(1) infinite;
        }
        @keyframes pbBlink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }

        @keyframes pbFadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* ══════════════════════════════════
           RESPONSIVE STYLES
        ══════════════════════════════════ */

        /* Tablet: stack detail view */
        @media (max-width: 900px) {
          .pb-detail { grid-template-columns: 1fr; }
          .pb-left-panel { position: static; }
        }

        /* Tablet: tighter controls row */
        @media (max-width: 700px) {
          .pb-nav { padding: 0 20px; }
          .pb-main { padding: 28px 16px 60px; }
          .pb-title { font-size: 28px; }

          /* Stack filters: search full width, selects side by side */
          .pb-controls { flex-direction: column; align-items: stretch; }
          .pb-search-wrap { min-width: 0; width: 100%; }
          .pb-filter-row {
            display: flex; gap: 10px;
          }
          .pb-filter-select { flex: 1; }
          .pb-result-count { text-align: center; }
        }

        /* Mobile: single column grid + tab switcher in detail */
        @media (max-width: 560px) {
          .pb-nav { padding: 0 14px; height: 56px; }
          .pb-nav-brand { font-size: 17px; }
          .pb-nav-icon { width: 28px; height: 28px; font-size: 13px; }
          .pb-back-btn { padding: 6px 12px; font-size: 12px; }

          .pb-main { padding: 20px 12px 60px; }
          .pb-title { font-size: 24px; }

          /* Grid → single column */
          .pb-grid-list { grid-template-columns: 1fr; gap: 10px; }
          .pb-problem-card { padding: 18px 16px; }
          .pb-card-title { font-size: 14px; }

          /* Detail view: show tabs, hide panels based on active tab */
          .pb-mobile-tabs {
            display: flex;
            margin-bottom: 16px;
            background: var(--card);
            border: 1px solid var(--border);
            border-radius: 12px;
            padding: 4px;
            gap: 4px;
          }
          .pb-tab-btn {
            flex: 1; padding: 9px;
            border: none; border-radius: 9px;
            background: transparent;
            color: var(--muted);
            font-family: 'DM Sans', sans-serif;
            font-size: 13px; font-weight: 500;
            cursor: pointer; transition: all 0.2s;
            touch-action: manipulation;
          }
          .pb-tab-btn.active {
            background: rgba(0,229,255,0.1);
            color: var(--accent);
            border: 1px solid rgba(0,229,255,0.25);
          }

          /* Hide inactive tab panel */
          .pb-left-panel.tab-hidden,
          .pb-right-panel.tab-hidden { display: none; }

          /* Shrink editor height on mobile */
          .pb-editor-wrap .monaco-editor { min-height: 280px; }
        }
      `}</style>

      <div className="pb-root">
        {/* BG */}
        <div className="pb-bg">
          <div className="pb-blob pb-blob-1" />
          <div className="pb-blob pb-blob-2" />
        </div>
        <div className="pb-grid-bg" />

        {/* NAVBAR */}
        <nav className="pb-nav">
          <div className="pb-nav-brand">
            <div className="pb-nav-icon">⚡</div>
            <span className="pb-nav-title">DevPrep AI</span>
          </div>
          <button
            className="pb-back-btn"
            onClick={() =>
              selected ? setSelected(null) : navigate("/dashboard")
            }
          >
            ← {selected ? "All Problems" : "Dashboard"}
          </button>
        </nav>

        <main className="pb-main">
          {/* ── LIST VIEW ── */}
          {!selected ? (
            <>
              <div className="pb-header">
                <div className="pb-eyebrow">Sharpen Your Skills</div>
                <h1 className="pb-title">
                  Coding <span>Problems</span>
                </h1>
                <p className="pb-subtitle">
                  Practice with curated problems — get AI hints when you're
                  stuck
                </p>
              </div>

              {/* Controls */}
              <div className="pb-controls">
                <div className="pb-search-wrap">
                  <span className="pb-search-icon">🔍</span>
                  <input
                    className="pb-search"
                    style={{ width: "100%", paddingLeft: 36 }}
                    placeholder="Search problems…"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
                {/* Wrapped in a div so they sit side-by-side on mobile */}
                <div
                  className="pb-filter-row"
                  style={{ display: "flex", gap: 10, width: "100%" }}
                >
                  <select
                    className="pb-filter-select"
                    style={{ flex: 1 }}
                    value={filterDiff}
                    onChange={(e) => setFilterDiff(e.target.value)}
                  >
                    {difficulties.map((d) => (
                      <option key={d} value={d}>
                        {d === "all" ? "All Difficulties" : d}
                      </option>
                    ))}
                  </select>
                  <select
                    className="pb-filter-select"
                    style={{ flex: 1 }}
                    value={filterCat}
                    onChange={(e) => setFilterCat(e.target.value)}
                  >
                    {categories.map((c) => (
                      <option key={c} value={c}>
                        {c === "all" ? "All Categories" : c}
                      </option>
                    ))}
                  </select>
                </div>
                <div
                  className="pb-result-count"
                  style={{ width: "100%", textAlign: "center" }}
                >
                  {filtered.length} problem{filtered.length !== 1 ? "s" : ""}
                </div>
              </div>

              {/* Problem grid */}
              <div className="pb-grid-list">
                {filtered.map((problem, idx) => {
                  const dc = diffColor(problem.difficulty);
                  const diffCls = problem.difficulty?.toLowerCase() || "easy";
                  return (
                    <div
                      key={problem.id}
                      className={`pb-problem-card ${diffCls}`}
                      style={{ animationDelay: `${idx * 0.04}s` }}
                      onClick={() => {
                        setSelected(problem);
                        setCode(problem.starterCode);
                        setHint("");
                        setActiveTab("problem");
                      }}
                    >
                      <div className="pb-card-top">
                        <span className="pb-card-num">
                          #{String(idx + 1).padStart(2, "0")}
                        </span>
                        <span
                          className="pb-diff-badge"
                          style={{
                            color: dc.color,
                            background: dc.bg,
                            borderColor: dc.border,
                          }}
                        >
                          {problem.difficulty}
                        </span>
                      </div>
                      <div className="pb-card-title">{problem.title}</div>
                      <div className="pb-card-cat">
                        <div className="pb-card-cat-dot" />
                        {problem.category}
                      </div>
                      <div className="pb-card-arrow">
                        Solve challenge <span>→</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            /* ── DETAIL VIEW ── */
            <div className="pb-detail">
              {/* Mobile tab switcher */}
              <div className="pb-mobile-tabs" style={{ gridColumn: "1 / -1" }}>
                <button
                  className={`pb-tab-btn${activeTab === "problem" ? " active" : ""}`}
                  onClick={() => setActiveTab("problem")}
                >
                  📄 Problem
                </button>
                <button
                  className={`pb-tab-btn${activeTab === "editor" ? " active" : ""}`}
                  onClick={() => setActiveTab("editor")}
                >
                  💻 Editor
                </button>
              </div>

              {/* LEFT: Problem info */}
              <div
                className={`pb-left-panel${activeTab === "editor" ? " tab-hidden" : ""}`}
              >
                <div className="pb-panel">
                  <div className="pb-panel-label">Problem</div>
                  <div className="pb-detail-title">{selected.title}</div>
                  <div className="pb-detail-badges">
                    {(() => {
                      const dc = diffColor(selected.difficulty);
                      return (
                        <span
                          className="pb-diff-badge"
                          style={{
                            color: dc.color,
                            background: dc.bg,
                            borderColor: dc.border,
                          }}
                        >
                          {selected.difficulty}
                        </span>
                      );
                    })()}
                    <span
                      style={{
                        fontSize: 11,
                        padding: "3px 10px",
                        borderRadius: 99,
                        background: "rgba(124,58,237,0.12)",
                        border: "1px solid rgba(124,58,237,0.25)",
                        color: "#a78bfa",
                        fontWeight: 600,
                        letterSpacing: "0.04em",
                      }}
                    >
                      {selected.category}
                    </span>
                  </div>
                  <div className="pb-panel-label">Description</div>
                  <p className="pb-desc-text">{selected.description}</p>
                </div>

                {selected.examples && (
                  <div className="pb-panel">
                    <div className="pb-panel-label">Example</div>
                    <pre className="pb-example-box">{selected.examples}</pre>
                  </div>
                )}
              </div>

              {/* RIGHT: Editor + Hint */}
              <div
                className={`pb-right-panel${activeTab === "problem" ? " tab-hidden" : ""}`}
                style={activeTab === "problem" ? {} : {}}
              >
                {/* On desktop both panels show; tab-hidden only applies on mobile via CSS */}
                <div className="pb-editor-wrap">
                  <div className="pb-editor-header">
                    <div className="pb-editor-dots">
                      <div
                        className="pb-editor-dot"
                        style={{ background: "#f87171" }}
                      />
                      <div
                        className="pb-editor-dot"
                        style={{ background: "#f59e0b" }}
                      />
                      <div
                        className="pb-editor-dot"
                        style={{ background: "#22d3a5" }}
                      />
                    </div>
                    <span className="pb-editor-lang">JavaScript</span>
                  </div>
                  <Editor
                    height="420px"
                    language="javascript"
                    value={code}
                    onChange={(value) => setCode(value || "")}
                    theme="vs-dark"
                    options={{
                      fontSize: 14,
                      minimap: { enabled: false },
                      fontFamily: "'JetBrains Mono', monospace",
                      lineNumbers: "on",
                      scrollBeyondLastLine: false,
                      padding: { top: 16, bottom: 16 },
                    }}
                  />
                </div>

                <button
                  className="pb-hint-btn"
                  onClick={getAIHint}
                  disabled={hinting}
                >
                  {hinting ? (
                    <>
                      <div className="pb-spinner" /> Generating hint…
                    </>
                  ) : (
                    <>💡 Get AI Hint</>
                  )}
                </button>

                {(hint || hinting) && (
                  <div className="pb-hint-box">
                    <div className="pb-hint-header">
                      {hinting && <span className="pb-hint-dot" />}
                      💡 AI Hint
                    </div>
                    <div className="pb-hint-text">
                      {hint}
                      {hinting && <span className="pb-cursor" />}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </main>
      </div>
    </>
  );
}

export default Problems;
