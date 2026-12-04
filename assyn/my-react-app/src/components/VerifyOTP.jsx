
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Container, Row, Col } from "react-bootstrap";
import { ArrowLeft, ShieldCheck, Check } from "lucide-react";

export default function VerifyOTP() {
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");

  const location = useLocation();
  const navigate = useNavigate();

  const email = location.state?.email || "";

  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!email) {
      navigate("/forgot-password", { replace: true });
      return;
    }

    if (!/^\d{6}$/.test(otp)) {
      setError("Enter the complete six-digit verification code.");
      return;
    }

    // Demo only: verify the OTP with your backend before proceeding.
    navigate("/reset-password", {
      state: { email, otp },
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

        {/* RIGHT: OTP verification form */}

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
                      to="/forgot-password"
                      className="back-link d-inline-flex align-items-center gap-2 mb-4"
                    >
                      <ArrowLeft size={18} />
                      Back
                    </Link>

                    <div className="auth-icon mb-3">
                      <ShieldCheck size={28} />
                    </div>

                    <h1 className="mb-2">Verify Your Email</h1>

                    <p className="subtitle mb-4">
                      Enter the six-digit verification code sent to
                      {email ? ` ${email}` : " your email address"}.
                    </p>

                    <form onSubmit={handleSubmit}>
                      <div className="mb-3">
                        <label htmlFor="otp" className="form-label">
                          Verification Code
                        </label>

                        <input
                          id="otp"
                          className="form-control otp-input text-center"
                          type="text"
                          inputMode="numeric"
                          autoComplete="one-time-code"
                          placeholder="000000"
                          maxLength={6}
                          value={otp}
                          onChange={(e) =>
                            setOtp(
                              e.target.value.replace(/\D/g, "").slice(0, 6)
                            )
                          }
                          aria-describedby={error ? "otp-error" : undefined}
                          required
                        />
                      </div>

                      {error && (
                        <div
                          id="otp-error"
                          className="alert alert-danger py-2"
                          role="alert"
                        >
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
                        Verify Code
                      </button>
                    </form>

                    <p className="footer-text text-center mt-4 mb-0">
                      Didn't receive the code?{" "}
                      <button
                        type="button"
                        className="btn btn-link p-0 align-baseline text-decoration-none"
                        onClick={() => navigate("/forgot-password")}
                      >
                        Try again
                      </button>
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
