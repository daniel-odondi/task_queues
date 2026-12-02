
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, ArrowLeft, KeyRound } from "lucide-react";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setError("");

    // Demo only: connect this to your Django API.
    navigate("/verify-otp", { state: { email } });
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <Link to="/login" className="back-link">
          <ArrowLeft size={18} /> Back to Login
        </Link>

        <div className="auth-icon">
          <KeyRound size={28} />
        </div>

        <h1 style={{color: 'black'}}>Forgot Password?</h1>
        <p className="subtitle">
          No worries! Enter your registered email address
          and we'll help you reset your password.
        </p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="email">Email Address</label>

          <div className="input-wrapper">
            <Mail size={19} />
            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />
          </div>

          {error && <p className="error-message">{error}</p>}

          <button type="submit" className="primary-button">
            Send Reset Code
          </button>
        </form>

        <p className="footer-text">
          Remember your password? <Link to="/login">Log in</Link>
        </p>
      </div>
    </div>
  );
}
