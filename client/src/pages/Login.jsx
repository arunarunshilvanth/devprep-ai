import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../api";

function Login() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const response = await api.post("/auth/login", formData);
      login(response.data.user, response.data.token);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;600&family=Jost:wght@200;300;400&display=swap');

        .login-page {
          font-family: 'Jost', sans-serif;
          background: #0a0a0f;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          position: relative;
          padding: 24px 16px;
        }

        /* Animated orbs */
        .login-orb {
          position: fixed;
          border-radius: 50%;
          filter: blur(80px);
          pointer-events: none;
          z-index: 0;
        }
        .login-orb-1 {
          width: 500px; height: 500px;
          background: radial-gradient(circle, rgba(108,59,255,0.35), transparent 70%);
          top: -150px; left: -100px;
          animation: loginDrift 12s ease-in-out infinite alternate;
        }
        .login-orb-2 {
          width: 400px; height: 400px;
          background: radial-gradient(circle, rgba(255,59,143,0.3), transparent 70%);
          bottom: -100px; right: -80px;
          animation: loginDrift 12s ease-in-out infinite alternate;
          animation-delay: -4s;
        }
        .login-orb-3 {
          width: 300px; height: 300px;
          background: radial-gradient(circle, rgba(59,143,255,0.25), transparent 70%);
          top: 50%; left: 50%; transform: translate(-50%,-50%);
          animation: loginDrift 12s ease-in-out infinite alternate;
          animation-delay: -8s;
        }
        @keyframes loginDrift {
          0%   { transform: translate(0,0) scale(1); }
          100% { transform: translate(40px,30px) scale(1.1); }
        }

        /* Grid */
        .login-grid {
          position: fixed; inset: 0; pointer-events: none; z-index: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px);
          background-size: 60px 60px;
        }

        /* Card */
        .login-card {
          position: relative; z-index: 1;
          width: 100%;
          max-width: 420px;
          padding: 52px 48px 44px;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 24px;
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          box-shadow: 0 0 80px rgba(108,59,255,0.12), 0 30px 60px rgba(0,0,0,0.5);
          animation: loginFadeUp 0.8s cubic-bezier(0.16,1,0.3,1) forwards;
        }
        .login-card::before {
          content: '';
          position: absolute; top: 0; left: 20%; right: 20%; height: 1px;
          background: linear-gradient(90deg, transparent, #a894ff, #ff94c8, transparent);
          border-radius: 1px; opacity: 0.7;
        }
        @keyframes loginFadeUp {
          from { opacity: 0; transform: translateY(30px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* Logo */
        .login-logo {
          display: flex; align-items: center; gap: 10px;
          margin-bottom: 36px;
        }
        .login-logo-icon {
          width: 36px; height: 36px;
          background: linear-gradient(135deg, #a894ff, #ff94c8);
          border-radius: 10px;
          display: flex; align-items: center; justify-content: center;
          font-size: 18px; color: white;
        }
        .login-logo-text {
          font-family: 'Cormorant Garamond', serif;
          font-size: 20px; font-weight: 600; letter-spacing: 0.04em;
          background: linear-gradient(90deg, #a894ff, #ff94c8);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        /* Heading */
        .login-heading { margin-bottom: 32px; }
        .login-heading h1 {
          font-family: 'Cormorant Garamond', serif;
          font-size: 38px; font-weight: 300;
          letter-spacing: -0.01em; line-height: 1.1;
          color: #f0eeff;
        }
        .login-heading h1 span {
          background: linear-gradient(90deg, #a894ff, #ff94c8);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .login-subtitle {
          margin-top: 8px; font-size: 13px; font-weight: 300;
          color: rgba(240,238,255,0.4); letter-spacing: 0.04em;
        }

        /* Error */
        .login-error {
          display: flex; align-items: center; gap: 8px;
          padding: 12px 16px;
          background: rgba(255,80,80,0.08);
          border: 1px solid rgba(255,80,80,0.2);
          border-radius: 10px;
          color: #ff8080;
          font-size: 13px;
          margin-bottom: 20px;
        }

        /* Fields */
        .login-fields { display: flex; flex-direction: column; gap: 14px; margin-bottom: 24px; }

        .login-field label {
          display: block;
          font-size: 11px; font-weight: 400;
          letter-spacing: 0.12em; text-transform: uppercase;
          color: rgba(240,238,255,0.4);
          margin-bottom: 8px;
          transition: color 0.3s;
        }
        .login-field:focus-within label { color: #a894ff; }

        .login-input-wrap { position: relative; }
        .login-input-icon {
          position: absolute; left: 16px; top: 50%;
          transform: translateY(-50%);
          color: rgba(240,238,255,0.3);
          pointer-events: none;
          transition: color 0.3s;
        }
        .login-field:focus-within .login-input-icon { color: #a894ff; }

        .login-input {
          width: 100%;
          padding: 14px 44px;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 12px;
          color: #f0eeff;
          font-family: 'Jost', sans-serif;
          font-size: 16px; /* 16px prevents iOS zoom on focus */
          font-weight: 300;
          letter-spacing: 0.02em;
          outline: none;
          transition: all 0.3s ease;
        }
        .login-input::placeholder { color: rgba(255,255,255,0.2); }
        .login-input:focus {
          background: rgba(168,148,255,0.06);
          border-color: rgba(168,148,255,0.6);
          box-shadow: 0 0 0 3px rgba(168,148,255,0.1), 0 0 20px rgba(168,148,255,0.08);
        }

        .login-eye-btn {
          position: absolute; right: 14px; top: 50%;
          transform: translateY(-50%);
          background: none; border: none; cursor: pointer;
          color: rgba(240,238,255,0.4); padding: 4px;
          transition: color 0.2s; display: flex; align-items: center;
        }
        .login-eye-btn:hover { color: #a894ff; }

        /* Forgot */
        .login-forgot {
          display: flex; justify-content: flex-end;
          margin-bottom: 24px;
        }
        .login-forgot a {
          font-size: 12px; color: rgba(240,238,255,0.4);
          text-decoration: none; letter-spacing: 0.03em;
          transition: color 0.2s;
        }
        .login-forgot a:hover { color: #a894ff; }

        /* Button */
        .login-btn {
          width: 100%; padding: 15px;
          background: linear-gradient(135deg, #7c5bff, #ff5bab);
          border: none; border-radius: 12px;
          color: #fff;
          font-family: 'Jost', sans-serif;
          font-size: 14px; font-weight: 400;
          letter-spacing: 0.1em; text-transform: uppercase;
          cursor: pointer; position: relative; overflow: hidden;
          transition: transform 0.2s, box-shadow 0.3s, opacity 0.2s;
          box-shadow: 0 8px 32px rgba(124,91,255,0.4);
          display: flex; align-items: center; justify-content: center; gap: 8px;
          /* Tap target: minimum 48px */
          min-height: 48px;
          touch-action: manipulation;
        }
        .login-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 14px 40px rgba(124,91,255,0.55);
        }
        .login-btn:active:not(:disabled) { transform: translateY(0); }
        .login-btn:disabled { opacity: 0.7; cursor: not-allowed; }

        /* Spinner */
        .login-spinner {
          width: 16px; height: 16px;
          border: 2px solid rgba(255,255,255,0.3);
          border-top-color: white;
          border-radius: 50%;
          animation: loginSpin 0.7s linear infinite;
        }
        @keyframes loginSpin { to { transform: rotate(360deg); } }

        /* Divider */
        .login-divider {
          display: flex; align-items: center; gap: 12px;
          margin: 24px 0;
        }
        .login-divider::before, .login-divider::after {
          content: ''; flex: 1;
          height: 1px; background: rgba(255,255,255,0.08);
        }
        .login-divider span {
          font-size: 11px; color: rgba(240,238,255,0.3);
          letter-spacing: 0.08em; text-transform: uppercase;
        }

        /* Social */
        .login-social { display: flex; gap: 12px; }
        .login-social-btn {
          flex: 1; padding: 12px;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 10px;
          color: rgba(240,238,255,0.4);
          font-family: 'Jost', sans-serif;
          font-size: 13px; font-weight: 300;
          cursor: pointer;
          display: flex; align-items: center; justify-content: center; gap: 8px;
          transition: all 0.25s;
          min-height: 44px;
          touch-action: manipulation;
        }
        .login-social-btn:hover {
          background: rgba(255,255,255,0.08);
          border-color: rgba(255,255,255,0.15);
          color: #f0eeff;
          transform: translateY(-1px);
        }

        /* Register row */
        .login-register {
          text-align: center; margin-top: 28px;
          font-size: 13px; font-weight: 300;
          color: rgba(240,238,255,0.4);
        }
        .login-register a {
          color: #a894ff; text-decoration: none; font-weight: 400;
          transition: color 0.2s;
        }
        .login-register a:hover { color: #ff94c8; }

        /* ── MOBILE RESPONSIVE ── */
        @media (max-width: 480px) {
          .login-page {
            padding: 16px 12px;
            align-items: flex-start;
            padding-top: 40px;
          }
          .login-card {
            padding: 36px 24px 32px;
            border-radius: 20px;
          }
          .login-heading h1 {
            font-size: 30px;
          }
          .login-logo {
            margin-bottom: 28px;
          }
          .login-heading {
            margin-bottom: 24px;
          }
          .login-social {
            flex-direction: column;
          }
          .login-social-btn {
            width: 100%;
          }
        }
      `}</style>

      <div className="login-page">
        {/* Background */}
        <div className="login-orb login-orb-1" />
        <div className="login-orb login-orb-2" />
        <div className="login-orb login-orb-3" />
        <div className="login-grid" />

        <div className="login-card">
          {/* Logo */}
          <div className="login-logo">
            <div className="login-logo-icon">✦</div>
            <div className="login-logo-text">Velora</div>
          </div>

          {/* Heading */}
          <div className="login-heading">
            <h1>
              Welcome <span>back.</span>
            </h1>
            <p className="login-subtitle">Sign in to continue your journey</p>
          </div>

          {/* Error */}
          {error && (
            <div className="login-error">
              <svg
                width="14"
                height="14"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit}>
            <div className="login-fields">
              {/* Email */}
              <div className="login-field">
                <label>Email address</label>
                <div className="login-input-wrap">
                  <span className="login-input-icon">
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
                  </span>
                  <input
                    className="login-input"
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div className="login-field">
                <label>Password</label>
                <div className="login-input-wrap">
                  <span className="login-input-icon">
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
                  </span>
                  <input
                    className="login-input"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                  <button
                    type="button"
                    className="login-eye-btn"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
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
                          d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="login-forgot">
              <a href="#">Forgot password?</a>
            </div>

            <button type="submit" className="login-btn" disabled={loading}>
              {loading ? (
                <>
                  <div className="login-spinner" /> Signing in...
                </>
              ) : (
                "Sign In"
              )}
            </button>
          </form>

          <div className="login-divider">
            <span>or continue with</span>
          </div>

          <div className="login-social">
            <button type="button" className="login-social-btn">
              <svg width="16" height="16" viewBox="0 0 24 24">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
              Google
            </button>
            <button type="button" className="login-social-btn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#94a3b8">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              Facebook
            </button>
          </div>

          <div className="login-register">
            Don't have an account? <Link to="/register">Create one free →</Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default Login;
