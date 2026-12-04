
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Container, Row, Col } from "react-bootstrap";
import { Mail, ArrowLeft, KeyRound, Check } from "lucide-react";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      setError("Please enter your email address.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    setError("");

    // Demo only: connect this to your Django API.
    navigate("/verify-otp", {
      state: { email: trimmedEmail },
    });
  }

  return (
    <Container fluid className="login-page p-0">
      <Row className="g-0 min-vh-100">
        {/* LEFT: Promotional panel */}
        <Col lg={4} className="login-sidebar">
          <Link
            to="/"
            className="brand-logo"
            aria-label="Supply Chain Jobs"
          >
            <span className="logo-top">SUPPLY</span>
            <span className="logo-middle">CHAIN</span>
            <span className="logo-bottom">JOBS</span>
          </Link>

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

        {/* RIGHT: Forgot password form */}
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
                      <KeyRound size={28} />
                    </div>

                    <h1 className="mb-2" style={{ color: "black" }}>
                      Forgot Password?
                    </h1>

                    <p className="subtitle mb-4">
                      No worries! Enter your registered email address
                      and we'll help you reset your password.
                    </p>

                    <form onSubmit={handleSubmit}>
                      <div className="mb-3">
                        <label htmlFor="email" className="form-label">
                          Email Address
                        </label>

                        <div className="input-group">
                          <span className="input-group-text">
                            <Mail size={19} />
                          </span>

                          <input
                            id="email"
                            className="form-control"
                            type="email"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            autoComplete="email"
                            required
                          />
                        </div>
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
                        Send Reset Code
                      </button>
                    </form>

                    <p className="footer-text text-center mt-4 mb-0">
                      Remember your password?{" "}
                      <Link to="/login">Log in</Link>
                    </p>
                  </div>
                </div>
              </Col>
            </Row>
          </Container>
        </Col>
      </Row>
    </Container>
  );
}
