
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, LockKeyhole, Eye, EyeOff } from "lucide-react";

export default function ResetPassword() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState("");

  const location = useLocation();
  const navigate = useNavigate();
  const { email, otp } = location.state || {};

  function handleSubmit(e) {
    e.preventDefault();

    if (!email || !otp) {
      navigate("/forgot-password");
      return;
    }

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Your passwords do not match.");
      return;
    }

    setError("");

    // Demo only: submit email, OTP and new password to Django.
    // Never change the password using frontend code alone.
    alert("Frontend validation passed. Connect your API to save the password.");
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <Link to="/login" className="back-link">
          <ArrowLeft size={18} /> Back to Login
        </Link>

        <div className="auth-icon">
          <LockKeyhole size={28} />
        </div>

        <h1>Create New Password</h1>
        <p className="subtitle">
          Choose a strong password you haven't used before.
        </p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="password">New Password</label>

          <div className="input-wrapper">
            <LockKeyhole size={18} />
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter new password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="new-password"
              minLength={8}
              required
            />
            <button
              type="button"
              className="icon-button"
              aria-label={showPassword ? "Hide password" : "Show password"}
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          <label htmlFor="confirmPassword">Confirm New Password</label>

          <div className="input-wrapper">
            <LockKeyhole size={18} />
            <input
              id="confirmPassword"
              type={showConfirm ? "text" : "password"}
              placeholder="Confirm new password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              autoComplete="new-password"
              required
            />
            <button
              type="button"
              className="icon-button"
              aria-label={showConfirm ? "Hide password" : "Show password"}
              onClick={() => setShowConfirm(!showConfirm)}
            >
              {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          <p className="password-hint">
            Use at least 8 characters.
          </p>

          {error && <p className="error-message">{error}</p>}

          <button type="submit" className="primary-button">
            Reset Password
          </button>
        </form>

        <p className="footer-text">
          Remember your password? <Link to="/login">Log in</Link>
        </p>
      </div>
    </div>
  );
}
