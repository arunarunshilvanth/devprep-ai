import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../api";

/* ── keyframe injector ── */
const STYLE_ID = "rg-styles";
function injectStyles() {
  if (document.getElementById(STYLE_ID)) return;
  const el = document.createElement("style");
  el.id = STYLE_ID;
  el.textContent = `
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

    #rg-root *, #rg-root *::before, #rg-root *::after { box-sizing: border-box !important; margin:0; padding:0; }

    @keyframes rg-blob1  { 0%{transform:scale(1) translate(0,0)}   100%{transform:scale(1.2) translate(50px,60px)} }
    @keyframes rg-blob2  { 0%{transform:scale(1) translate(0,0)}   100%{transform:scale(1.1) translate(-40px,-50px)} }
    @keyframes rg-blob3  { 0%{transform:scale(1) translate(0,0)}   100%{transform:scale(1.15) translate(30px,-40px)} }
    @keyframes rg-fadeup { from{opacity:0;transform:translateY(28px)} to{opacity:1;transform:translateY(0)} }
    @keyframes rg-fadein { from{opacity:0} to{opacity:1} }
    @keyframes rg-spin   { to{transform:rotate(360deg)} }
    @keyframes rg-border {
      0%,100% { background-position: 0% 50%; }
      50%      { background-position: 100% 50%; }
    }
    @keyframes rg-float {
      0%,100% { transform:translateY(0) rotate(-1deg); }
      50%      { transform:translateY(-8px) rotate(1deg); }
    }
    @keyframes rg-pulse-dot {
      0%,100% { opacity:1; transform:scale(1); }
      50%      { opacity:0.5; transform:scale(0.8); }
    }
    @keyframes rg-shake {
      0%,100%{transform:translateX(0)} 20%{transform:translateX(-6px)} 40%{transform:translateX(6px)} 60%{transform:translateX(-4px)} 80%{transform:translateX(4px)}
    }

    #rg-root .rg-card   { animation: rg-fadeup .7s cubic-bezier(.16,1,.3,1) both; }
    #rg-root .rg-label  { animation: rg-fadeup .6s .08s cubic-bezier(.16,1,.3,1) both; }
    #rg-root .rg-field1 { animation: rg-fadeup .6s .12s cubic-bezier(.16,1,.3,1) both; }
    #rg-root .rg-field2 { animation: rg-fadeup .6s .18s cubic-bezier(.16,1,.3,1) both; }
    #rg-root .rg-field3 { animation: rg-fadeup .6s .24s cubic-bezier(.16,1,.3,1) both; }
    #rg-root .rg-btn    { animation: rg-fadeup .6s .30s cubic-bezier(.16,1,.3,1) both; }
    #rg-root .rg-foot   { animation: rg-fadeup .6s .36s cubic-bezier(.16,1,.3,1) both; }

    #rg-root .rg-input {
      width: 100%;
      background: rgba(255,255,255,0.04);
      border: 1px solid rgba(255,255,255,0.1);
      border-radius: 12px;
      padding: 14px 18px 14px 46px;
      color: #e2e8f0;
      font-family: 'DM Sans', sans-serif;
      font-size: 16px; /* prevents iOS zoom */
      font-weight: 400;
      outline: none;
      transition: all 0.25s;
      caret-color: #00e5ff;
    }
    #rg-root .rg-input::placeholder { color: rgba(226,232,240,0.3); }
    #rg-root .rg-input:focus {
      border-color: rgba(0,229,255,0.5);
      background: rgba(0,229,255,0.04);
      box-shadow: 0 0 0 3px rgba(0,229,255,0.08), inset 0 1px 0 rgba(255,255,255,0.05);
    }
    #rg-root .rg-input.error {
      border-color: rgba(248,113,113,0.6);
      animation: rg-shake 0.4s ease;
    }

    #rg-root .rg-submit {
      width: 100%;
      padding: 15px;
      min-height: 48px;
      border: none;
      border-radius: 12px;
      background: linear-gradient(135deg, #00e5ff, #7c3aed);
      color: #fff;
      font-family: 'Syne', sans-serif;
      font-size: 15px;
      font-weight: 700;
      letter-spacing: 0.03em;
      cursor: pointer;
      transition: all 0.25s;
      position: relative;
      overflow: hidden;
      touch-action: manipulation;
    }
    #rg-root .rg-submit::before {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(135deg, rgba(255,255,255,0.15), transparent);
      opacity: 0;
      transition: opacity 0.2s;
    }
    #rg-root .rg-submit:hover::before { opacity: 1; }
    #rg-root .rg-submit:hover { transform: translateY(-2px); box-shadow: 0 12px 32px rgba(0,229,255,0.25); }
    #rg-root .rg-submit:active { transform: translateY(0); }
    #rg-root .rg-submit:disabled { opacity: 0.65; cursor: not-allowed; transform: none; }

    #rg-root .rg-strength-bar {
      height: 3px; border-radius: 99px;
      transition: width 0.4s cubic-bezier(.34,1.56,.64,1), background 0.3s;
    }

    #rg-root .rg-side-badge {
      animation: rg-float 5s ease-in-out infinite;
    }

    /* ── MOBILE: hide side badges, fix padding ── */
    @media (max-width: 860px) {
      #rg-root .rg-side-badge { display: none !important; }
    }

    @media (max-width: 480px) {
      #rg-root .rg-page {
        align-items: flex-start !important;
        padding-top: 32px !important;
      }
      #rg-root .rg-inner-card {
        padding: 28px 20px 24px !important;
      }
      #rg-root .rg-perks {
        flex-wrap: wrap !important;
        gap: 10px !important;
      }
    }
  `;
  document.head.appendChild(el);
}

/* ── password strength ── */
function getStrength(pw) {
  if (!pw) return { score: 0, label: "", color: "transparent", width: "0%" };
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  const map = [
    { label: "Weak", color: "#f87171", width: "25%" },
    { label: "Fair", color: "#f59e0b", width: "50%" },
    { label: "Good", color: "#22d3a5", width: "75%" },
    { label: "Strong", color: "#00e5ff", width: "100%" },
  ];
  return { score, ...map[Math.min(score - 1, 3)] };
}

/* ── icons ── */
const Icon = {
  user: (
    <svg
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
      />
    </svg>
  ),
  email: (
    <svg
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
      />
    </svg>
  ),
  lock: (
    <svg
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z"
      />
    </svg>
  ),
  eye: (open) =>
    open ? (
      <svg
        width="16"
        height="16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </svg>
    ) : (
      <svg
        width="16"
        height="16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88"
        />
      </svg>
    ),
  check: (
    <svg
      width="14"
      height="14"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4.5 12.75l6 6 9-13.5"
      />
    </svg>
  ),
  spin: (
    <svg
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
      style={{ animation: "rg-spin .8s linear infinite" }}
    >
      <path
        d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"
        strokeLinecap="round"
      />
    </svg>
  ),
};

const Field = ({ cls, icon, children, hint }) => (
  <div className={cls} style={{ position: "relative" }}>
    <div
      style={{
        position: "absolute",
        left: 16,
        top: "50%",
        transform: "translateY(-50%)",
        color: "rgba(226,232,240,0.35)",
        pointerEvents: "none",
        display: "flex",
        alignItems: "center",
        zIndex: 1,
      }}
    >
      {icon}
    </div>
    {children}
    {hint && (
      <p
        style={{ fontSize: 11, color: "#f87171", marginTop: 5, paddingLeft: 4 }}
      >
        {hint}
      </p>
    )}
  </div>
);

export default function Register() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fieldErr, setFieldErr] = useState({});
  const { login } = useAuth();
  const navigate = useNavigate();

  injectStyles();

  const strength = getStrength(formData.password);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setFieldErr({ ...fieldErr, [e.target.name]: false });
    setError("");
  };

  const validate = () => {
    const errs = {};
    if (!formData.username.trim()) errs.username = true;
    if (!formData.email.includes("@")) errs.email = true;
    if (formData.password.length < 6) errs.password = true;
    setFieldErr(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!validate()) return;
    setLoading(true);
    try {
      const response = await api.post("/auth/register", formData);
      login(response.data.user, response.data.token);
      navigate("/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      id="rg-root"
      className="rg-page"
      style={{
        minHeight: "100vh",
        background: "#06080f",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'DM Sans', sans-serif",
        position: "relative",
        overflow: "hidden",
        padding: "24px 16px",
      }}
    >
      {/* ── ambient blobs ── */}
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
            width: 600,
            height: 600,
            borderRadius: "50%",
            background: "#7c3aed",
            filter: "blur(130px)",
            opacity: 0.2,
            top: -200,
            left: -150,
            animation: "rg-blob1 18s ease-in-out infinite alternate",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 500,
            height: 500,
            borderRadius: "50%",
            background: "#00e5ff",
            filter: "blur(130px)",
            opacity: 0.12,
            bottom: -150,
            right: -100,
            animation: "rg-blob2 14s ease-in-out infinite alternate",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 300,
            height: 300,
            borderRadius: "50%",
            background: "#22d3a5",
            filter: "blur(100px)",
            opacity: 0.1,
            top: "40%",
            left: "60%",
            animation: "rg-blob3 20s ease-in-out infinite alternate",
          }}
        />
        <div
          style={{
            position: "fixed",
            inset: 0,
            backgroundImage: `linear-gradient(rgba(255,255,255,0.018) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.018) 1px, transparent 1px)`,
            backgroundSize: "44px 44px",
          }}
        />
      </div>

      {/* ── floating side badges — hidden on mobile via CSS ── */}
      <div
        className="rg-side-badge"
        style={{
          position: "fixed",
          left: 40,
          top: "30%",
          zIndex: 2,
          display: "flex",
          flexDirection: "column",
          gap: 12,
          opacity: 0.6,
        }}
      >
        {["🎯 AI Interviews", "💻 DSA Practice", "📊 Analytics"].map((t, i) => (
          <div
            key={i}
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 10,
              padding: "8px 14px",
              fontSize: 12,
              color: "rgba(226,232,240,0.6)",
              fontFamily: "'DM Sans', sans-serif",
              whiteSpace: "nowrap",
            }}
          >
            {t}
          </div>
        ))}
      </div>

      {/* ── main card ── */}
      <div
        className="rg-card"
        style={{
          position: "relative",
          zIndex: 10,
          width: "100%",
          maxWidth: 440,
        }}
      >
        {/* gradient border wrapper */}
        <div
          style={{
            padding: 1,
            borderRadius: 24,
            background:
              "linear-gradient(135deg, rgba(0,229,255,0.3), rgba(124,58,237,0.3), rgba(34,211,165,0.2))",
          }}
        >
          <div
            className="rg-inner-card"
            style={{
              background: "#0e1520",
              borderRadius: 23,
              padding: "36px 36px 32px",
              boxShadow:
                "0 30px 80px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.05)",
            }}
          >
            {/* ── brand ── */}
            <div
              className="rg-label"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginBottom: 28,
              }}
            >
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 10,
                  flexShrink: 0,
                  background: "linear-gradient(135deg, #00e5ff, #7c3aed)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 17,
                }}
              >
                ⚡
              </div>
              <div>
                <div
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    fontSize: 18,
                    fontWeight: 800,
                    background: "linear-gradient(90deg, #00e5ff, #a78bfa)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    letterSpacing: "-0.01em",
                  }}
                >
                  DevPrep AI
                </div>
                <div
                  style={{
                    fontSize: 11,
                    color: "rgba(226,232,240,0.35)",
                    marginTop: 1,
                  }}
                >
                  Interview prep platform
                </div>
              </div>
              <div
                style={{
                  marginLeft: "auto",
                  display: "flex",
                  alignItems: "center",
                  gap: 5,
                }}
              >
                <div
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: "50%",
                    background: "#22d3a5",
                    animation: "rg-pulse-dot 2s ease-in-out infinite",
                  }}
                />
                <span
                  style={{ fontSize: 10, color: "#22d3a5", fontWeight: 500 }}
                >
                  LIVE
                </span>
              </div>
            </div>

            {/* ── headline ── */}
            <div style={{ marginBottom: 28 }}>
              <h1
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontSize: 26,
                  fontWeight: 800,
                  color: "#e2e8f0",
                  letterSpacing: "-0.03em",
                  lineHeight: 1.1,
                  margin: 0,
                }}
              >
                Create your account
              </h1>
              <p
                style={{
                  fontSize: 13,
                  color: "rgba(226,232,240,0.42)",
                  marginTop: 7,
                }}
              >
                Join thousands of devs cracking interviews
              </p>
            </div>

            {/* ── error banner ── */}
            {error && (
              <div
                style={{
                  background: "rgba(248,113,113,0.1)",
                  border: "1px solid rgba(248,113,113,0.25)",
                  borderRadius: 10,
                  padding: "11px 14px",
                  marginBottom: 18,
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  animation: "rg-fadein .3s ease",
                }}
              >
                <span style={{ fontSize: 15 }}>⚠️</span>
                <span style={{ fontSize: 13, color: "#f87171" }}>{error}</span>
              </div>
            )}

            {/* ── form ── */}
            <form
              onSubmit={handleSubmit}
              style={{ display: "flex", flexDirection: "column", gap: 14 }}
            >
              {/* username */}
              <Field
                cls="rg-field1"
                icon={Icon.user}
                hint={fieldErr.username ? "Username is required" : ""}
              >
                <input
                  className={`rg-input${fieldErr.username ? " error" : ""}`}
                  type="text"
                  name="username"
                  placeholder="Username"
                  value={formData.username}
                  onChange={handleChange}
                  autoComplete="username"
                />
              </Field>

              {/* email */}
              <Field
                cls="rg-field2"
                icon={Icon.email}
                hint={fieldErr.email ? "Enter a valid email" : ""}
              >
                <input
                  className={`rg-input${fieldErr.email ? " error" : ""}`}
                  type="email"
                  name="email"
                  placeholder="Email address"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                />
              </Field>

              {/* password */}
              <div className="rg-field3">
                <div style={{ position: "relative" }}>
                  <div
                    style={{
                      position: "absolute",
                      left: 16,
                      top: "50%",
                      transform: "translateY(-50%)",
                      color: "rgba(226,232,240,0.35)",
                      pointerEvents: "none",
                      display: "flex",
                      alignItems: "center",
                      zIndex: 1,
                    }}
                  >
                    {Icon.lock}
                  </div>
                  <input
                    className={`rg-input${fieldErr.password ? " error" : ""}`}
                    type={showPw ? "text" : "password"}
                    name="password"
                    placeholder="Password (min. 6 chars)"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="new-password"
                    style={{ paddingRight: 46 }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw(!showPw)}
                    style={{
                      position: "absolute",
                      right: 14,
                      top: "50%",
                      transform: "translateY(-50%)",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      color: "rgba(226,232,240,0.4)",
                      padding: 4,
                      display: "flex",
                      alignItems: "center",
                      transition: "color 0.2s",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = "#e2e8f0")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = "rgba(226,232,240,0.4)")
                    }
                  >
                    {Icon.eye(showPw)}
                  </button>
                </div>

                {/* strength meter */}
                {formData.password && (
                  <div style={{ marginTop: 8 }}>
                    <div
                      style={{
                        height: 3,
                        background: "rgba(255,255,255,0.07)",
                        borderRadius: 99,
                        overflow: "hidden",
                      }}
                    >
                      <div
                        className="rg-strength-bar"
                        style={{
                          width: strength.width,
                          background: strength.color,
                        }}
                      />
                    </div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        marginTop: 5,
                      }}
                    >
                      <span
                        style={{
                          fontSize: 11,
                          color: strength.color,
                          fontWeight: 500,
                        }}
                      >
                        {strength.label}
                      </span>
                      <span
                        style={{ fontSize: 11, color: "rgba(226,232,240,0.3)" }}
                      >
                        {formData.password.length} chars
                      </span>
                    </div>
                  </div>
                )}
                {fieldErr.password && (
                  <p
                    style={{
                      fontSize: 11,
                      color: "#f87171",
                      marginTop: 5,
                      paddingLeft: 4,
                    }}
                  >
                    Password must be at least 6 characters
                  </p>
                )}
              </div>

              {/* perks row */}
              <div
                className="rg-perks"
                style={{ display: "flex", gap: 14, margin: "2px 0" }}
              >
                {["Free forever", "AI-powered", "No spam"].map((t) => (
                  <div
                    key={t}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 5,
                      fontSize: 11,
                      color: "rgba(226,232,240,0.4)",
                    }}
                  >
                    <span style={{ color: "#22d3a5", display: "flex" }}>
                      {Icon.check}
                    </span>{" "}
                    {t}
                  </div>
                ))}
              </div>

              {/* submit */}
              <button
                className="rg-btn rg-submit"
                type="submit"
                disabled={loading}
              >
                {loading ? (
                  <span
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 8,
                    }}
                  >
                    {Icon.spin} Creating account…
                  </span>
                ) : (
                  "Create Account →"
                )}
              </button>
            </form>

            {/* ── divider ── */}
            <div
              className="rg-foot"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                margin: "22px 0 18px",
              }}
            >
              <div
                style={{
                  flex: 1,
                  height: 1,
                  background: "rgba(255,255,255,0.07)",
                }}
              />
              <span
                style={{
                  fontSize: 11,
                  color: "rgba(226,232,240,0.25)",
                  letterSpacing: "0.06em",
                }}
              >
                ALREADY HAVE AN ACCOUNT?
              </span>
              <div
                style={{
                  flex: 1,
                  height: 1,
                  background: "rgba(255,255,255,0.07)",
                }}
              />
            </div>

            {/* ── login link ── */}
            <div style={{ textAlign: "center" }}>
              <Link
                to="/login"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "11px 28px",
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 10,
                  color: "#e2e8f0",
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 13,
                  fontWeight: 500,
                  textDecoration: "none",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.08)";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.18)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.04)";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                }}
              >
                Sign in to your account
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
