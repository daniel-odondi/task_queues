
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Container, Row, Col } from "react-bootstrap";
import {
  ArrowLeft,
  LockKeyhole,
  Eye,
  EyeOff,
  Check,
} from "lucide-react";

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
    <Container fluid className="login-page p-0">
          <Row className="g-0 min-vh-100">
    
            {/* LEFT: Promotional panel */}
            <Col lg={4} className="login-sidebar">
              <a href="/" className="brand-logo" aria-label="Supply Chain Jobs">
                <span className="logo-top">SUPPLY</span>
                <span className="logo-middle">CHAIN</span>
                <span className="logo-bottom">JOBS</span>
              </a>
    
              <div className="sidebar-content">
                <img
                  src="/photo1.png"
                  alt="Professional exploring job opportunities"
                  className="hero-image"
                />
    
                <h1 className="sidebar-heading">
                  Supply chain careers
                  <br />
                  start here
                </h1>
    
                <ul className="benefits-list">
                  <li>
                    <span className="benefit-check">
                      <Check size={15} strokeWidth={3} />
                    </span>
                    Jobs in supply chain only
                  </li>
    
                  <li>
                    <span className="benefit-check">
                      <Check size={15} strokeWidth={3} />
                    </span>
                    One profile for every application
                  </li>
    
                  <li>
                    <span className="benefit-check">
                      <Check size={15} strokeWidth={3} />
                    </span>
                    Fair, scored interviews
                  </li>
                </ul>
              </div>
    
              <footer className="sidebar-footer">
                © 2026 Supply Chain Jobs. All rights reserved.
              </footer>
            </Col>
    
            {/* RIGHT: Login form */}

            {/* RIGHT: Reset password form */}
            <Col
              lg={8}
              className="login-main d-flex align-items-center justify-content-center p-3 p-md-4"
            >
              <Container fluid>
                <Row className="justify-content-center">
                  <Col xs={12} sm={10} md={8} lg={8} xl={7}>
                    <div className="auth-page w-100">
                      <div className="auth-card w-100">
                        <Link
                          to="/login"
                          className="back-link d-inline-flex align-items-center gap-2 mb-4"
                        >
                          <ArrowLeft size={18} />
                          Back to Login
                        </Link>

                        <div className="auth-icon mb-3">
                          <LockKeyhole size={28} />
                        </div>

                        <h1 className="mb-2">Create New Password</h1>

                        <p className="subtitle mb-4">
                          Choose a strong password you haven't used before.
                        </p>

                        <form onSubmit={handleSubmit}>
                          {/* New password */}
                          <div className="mb-3">
                            <label htmlFor="password" className="form-label">
                              New Password
                            </label>

                            <div className="input-group">
                              <span className="input-group-text">
                                <LockKeyhole size={18} />
                              </span>

                              <input
                                id="password"
                                className="form-control"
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
                                className="btn btn-outline-secondary"
                                aria-label={
                                  showPassword ? "Hide password" : "Show password"
                                }
                                onClick={() => setShowPassword((prev) => !prev)}
                              >
                                {showPassword ? (
                                  <EyeOff size={18} />
                                ) : (
                                  <Eye size={18} />
                                )}
                              </button>
                            </div>
                          </div>

                          {/* Confirm password */}
                          <div className="mb-3">
                            <label
                              htmlFor="confirmPassword"
                              className="form-label"
                            >
                              Confirm New Password
                            </label>

                            <div className="input-group">
                              <span className="input-group-text">
                                <LockKeyhole size={18} />
                              </span>

                              <input
                                id="confirmPassword"
                                className="form-control"
                                type={showConfirm ? "text" : "password"}
                                placeholder="Confirm new password"
                                value={confirmPassword}
                                onChange={(e) =>
                                  setConfirmPassword(e.target.value)
                                }
                                autoComplete="new-password"
                                required
                              />

                              <button
                                type="button"
                                className="btn btn-outline-secondary"
                                aria-label={
                                  showConfirm ? "Hide password" : "Show password"
                                }
                                onClick={() => setShowConfirm((prev) => !prev)}
                              >
                                {showConfirm ? (
                                  <EyeOff size={18} />
                                ) : (
                                  <Eye size={18} />
                                )}
                              </button>
                            </div>
                          </div>

                          <div className="form-text mb-3">
                            Use at least 8 characters.
                          </div>

                          {error && (
                            <div className="alert alert-danger py-2" role="alert">
                              {error}
                            </div>
                          )}

                          <button
                            type="submit"
                            className="btn w-100 py-2 text-white"
                            style={{
                              backgroundColor: "#8dbd2e",
                              borderColor: "#8dbd2e",
                            }}
                          >
                            Reset Password
                          </button>
                        </form>

                        <p className="footer-text text-center mt-4 mb-0">
                          Remember your password?{" "}
                          <Link to="/login" className="text-decoration-none">
                            Log in
                          </Link>
                        </p>
                      </div>
                    </div>
                  </Col>
                </Row>
              </Container>
            </Col>

    
          </Row>
        </Container>

        
    // <div className="auth-page">
    //   <div className="auth-card">
    //     <Link to="/login" className="back-link">
    //       <ArrowLeft size={18} /> Back to Login
    //     </Link>

    //     <div className="auth-icon">
    //       <LockKeyhole size={28} />
    //     </div>

    //     <h1>Create New Password</h1>
    //     <p className="subtitle">
    //       Choose a strong password you haven't used before.
    //     </p>

    //     <form onSubmit={handleSubmit}>
    //       <label htmlFor="password">New Password</label>

    //       <div className="input-wrapper">
    //         <LockKeyhole size={18} />
    //         <input
    //           id="password"
    //           type={showPassword ? "text" : "password"}
    //           placeholder="Enter new password"
    //           value={password}
    //           onChange={(e) => setPassword(e.target.value)}
    //           autoComplete="new-password"
    //           minLength={8}
    //           required
    //         />
    //         <button
    //           type="button"
    //           className="icon-button"
    //           aria-label={showPassword ? "Hide password" : "Show password"}
    //           onClick={() => setShowPassword(!showPassword)}
    //         >
    //           {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
    //         </button>
    //       </div>

    //       <label htmlFor="confirmPassword">Confirm New Password</label>

    //       <div className="input-wrapper">
    //         <LockKeyhole size={18} />
    //         <input
    //           id="confirmPassword"
    //           type={showConfirm ? "text" : "password"}
    //           placeholder="Confirm new password"
    //           value={confirmPassword}
    //           onChange={(e) => setConfirmPassword(e.target.value)}
    //           autoComplete="new-password"
    //           required
    //         />
    //         <button
    //           type="button"
    //           className="icon-button"
    //           aria-label={showConfirm ? "Hide password" : "Show password"}
    //           onClick={() => setShowConfirm(!showConfirm)}
    //         >
    //           {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
    //         </button>
    //       </div>

    //       <p className="password-hint">
    //         Use at least 8 characters.
    //       </p>

    //       {error && <p className="error-message">{error}</p>}

    //       <button type="submit" className="primary-button">
    //         Reset Password
    //       </button>
    //     </form>

    //     <p className="footer-text">
    //       Remember your password? <Link to="/login">Log in</Link>
    //     </p>
    //   </div>
    // </div>
  );
}
