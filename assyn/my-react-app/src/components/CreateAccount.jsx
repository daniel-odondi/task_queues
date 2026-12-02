
import { useState } from "react";
import {
  Container,
  Row,
  Col,
  Form,
  Button,
} from "react-bootstrap";
import { Check, Eye, EyeOff } from "lucide-react";
import "../CreateAccount.css";

export default function CreateAccount() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (!fullName.trim() || !email.trim() || !password || !confirmPassword) {
      setError("Please complete all required fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (password.length < 8) {
      setError("Your password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Your passwords do not match.");
      return;
    }

    if (!agreeToTerms) {
      setError("Please accept the terms and conditions.");
      return;
    }

    // Connect your registration API here.
    console.log({
      fullName,
      email,
      password,
    });
  }

  function handleSocialSignup(provider) {
    // Connect Google or LinkedIn OAuth here.
    console.log(`Create account with ${provider}`);
  }

  return (
    <Container fluid className="signup-page p-0">
      <Row className="g-0 min-vh-100">

        {/* LEFT PROMOTIONAL PANEL */}
        <Col lg={4} className="signup-sidebar">
          <a
            href="/"
            className="signup-brand-logo"
            aria-label="Supply Chain Jobs home"
          >
            <span className="signup-logo-top">SUPPLY</span>
            <span className="signup-logo-middle">CHAIN</span>
            <span className="signup-logo-bottom">JOBS</span>
          </a>

          <div className="signup-sidebar-content">
            <img
              src="/photo1.png"
              alt="Professional exploring career opportunities"
              className="signup-hero-image"
            />

            <h1 className="signup-sidebar-heading">
              Your next career
              <br />
              starts here
            </h1>

            <p className="signup-description">
              Create your profile and discover opportunities
              in supply chain and logistics.
            </p>

            <ul className="signup-benefits">
              <li>
                <span className="signup-check">
                  <Check size={15} strokeWidth={3} />
                </span>
                Jobs in supply chain only
              </li>

              <li>
                <span className="signup-check">
                  <Check size={15} strokeWidth={3} />
                </span>
                One profile for every application
              </li>

              <li>
                <span className="signup-check">
                  <Check size={15} strokeWidth={3} />
                </span>
                Fair, scored interviews
              </li>
            </ul>
          </div>

          <footer className="signup-sidebar-footer">
            © 2026 Supply Chain Jobs. All rights reserved.
          </footer>
        </Col>

        {/* RIGHT REGISTRATION PANEL */}
        <Col lg={8} className="signup-main">
          <div className="signup-container">

            <header className="signup-header">
              <h2>Create your account</h2>
              <p>
                Join Supply Chain Jobs to discover opportunities,
                manage applications and receive interview invites.
              </p>
            </header>

            {/* SOCIAL SIGN-UP */}
            <div className="signup-social-buttons">
              <Button
                type="button"
                variant="outline-light"
                className="signup-social-button"
                onClick={() => handleSocialSignup("Google")}
              >
                <span className="signup-google-icon">G</span>
                Continue with Google
              </Button>

              <Button
                type="button"
                variant="outline-light"
                className="signup-social-button"
                onClick={() => handleSocialSignup("LinkedIn")}
              >
                <span className="signup-linkedin-icon">in</span>
                Continue with LinkedIn
              </Button>
            </div>

            {/* DIVIDER */}
            <div className="signup-divider">
              <span />
              <span>or sign up with email</span>
              <span />
            </div>

            {/* REGISTRATION FORM */}
            <Form onSubmit={handleSubmit} noValidate>

              <Form.Group
                className="signup-form-group"
                controlId="fullName"
              >
                <Form.Label>Full name</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter your full name"
                  autoComplete="name"
                  value={fullName}
                  onChange={(event) => setFullName(event.target.value)}
                  className="signup-input"
                />
              </Form.Group>

              <Form.Group
                className="signup-form-group"
                controlId="signupEmail"
              >
                <Form.Label>Email address</Form.Label>
                <Form.Control
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="signup-input"
                />
              </Form.Group>

              <Form.Group
                className="signup-form-group"
                controlId="signupPassword"
              >
                <Form.Label>Password</Form.Label>

                <div className="signup-password-wrapper">
                  <Form.Control
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a password"
                    autoComplete="new-password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    className="signup-input"
                  />

                  <button
                    type="button"
                    className="signup-password-toggle"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    onClick={() => setShowPassword((previous) => !previous)}
                  >
                    {showPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>

                <Form.Text className="signup-help-text">
                  Use at least 8 characters.
                </Form.Text>
              </Form.Group>

              <Form.Group
                className="signup-form-group"
                controlId="confirmPassword"
              >
                <Form.Label>Confirm password</Form.Label>

                <div className="signup-password-wrapper">
                  <Form.Control
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Re-enter your password"
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(event) =>
                      setConfirmPassword(event.target.value)
                    }
                    className="signup-input"
                  />

                  <button
                    type="button"
                    className="signup-password-toggle"
                    aria-label={
                      showConfirmPassword
                        ? "Hide confirm password"
                        : "Show confirm password"
                    }
                    onClick={() =>
                      setShowConfirmPassword((previous) => !previous)
                    }
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </Form.Group>

              {/* TERMS AND CONDITIONS */}
              <Form.Check
                id="agreeToTerms"
                type="checkbox"
                className="signup-terms"
                checked={agreeToTerms}
                onChange={(event) => setAgreeToTerms(event.target.checked)}
                label={
                  <>
                    I agree to the{" "}
                    <a href="/terms" className="signup-text-link">
                      Terms and Conditions
                    </a>{" "}
                    and{" "}
                    <a href="/privacy" className="signup-text-link">
                      Privacy Policy
                    </a>
                    .
                  </>
                }
              />

              {error && (
                <p className="signup-error" role="alert">
                  {error}
                </p>
              )}

              <Button type="submit" className="signup-submit-button">
                Create account
              </Button>
            </Form>

            <p className="signup-login-prompt">
              Already have an account?{" "}
              <a href="/login" className="signup-text-link">
                Sign in
              </a>
            </p>

          </div>
        </Col>

      </Row>
    </Container>
  );
}















// import { useState } from "react";

// function SearchIcon() {
//   return (
//     <svg
//       width="23"
//       height="23"
//       viewBox="0 0 24 24"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="2"
//       strokeLinecap="round"
//     >
//       <circle cx="10.8" cy="10.8" r="7.3" />
//       <path d="m16.2 16.2 4.3 4.3" />
//     </svg>
//   );
// }

// function BriefcaseIcon() {
//   return (
//     <svg
//       width="23"
//       height="23"
//       viewBox="0 0 24 24"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="2"
//       strokeLinecap="round"
//       strokeLinejoin="round"
//     >
//       <rect x="3" y="7" width="18" height="14" rx="2" />
//       <path d="M8 7V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v3" />
//       <path d="M12 7v14" />
//     </svg>
//   );
// }

// function CheckIcon() {
//   return (
//     <svg
//       width="13"
//       height="13"
//       viewBox="0 0 24 24"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="3"
//       strokeLinecap="round"
//       strokeLinejoin="round"
//     >
//       <path d="m5 12 4 4L19 6" />
//     </svg>
//   );
// }

// function BrandLogo() {
//   return (
//     <div className="brand-logo" aria-label="Supply Chain Jobs">
//       <span className="logo-arc logo-arc-green" />
//       <span className="logo-arc logo-arc-black" />
//       <span className="logo-small">SUPPLY</span>
//       <span className="logo-small">CHAIN</span>
//       <strong>JOBS</strong>
//     </div>
//   );
// }

// function PromoPanel() {
//   const benefits = [
//     "Jobs in supply chain only",
//     "One profile for every application",
//     "Fair, scored interviews",
//   ];

//   return (
//     <aside className="promo-panel">
//       <BrandLogo />

//       <div className="promo-content">
//         <img
//           className="promo-image"
//           src="/photo1.png"
//           alt="Professional using her phone in a city"
//         />

//         <h2 style={{color: "black"}}>
//           Supply chain careers
//           <br />
//           start here
//         </h2>

//         <ul className="benefits-list">
//           {benefits.map((benefit) => (
//             <li key={benefit}>
//               <span className="check-circle">
//                 <CheckIcon />
//               </span>
//               <span>{benefit}</span>
//             </li>
//           ))}
//         </ul>
//       </div>

//       <p className="promo-footer">
//         © 2026 Supply Chain Jobs
//       </p>
//     </aside>
//   );
// }

// function SocialButton({ provider, children, onClick }) {
//   return (
//     <button
//       type="button"
//       className="social-button"
//       onClick={onClick}
//     >
//       {provider === "google" ? (
//         <span className="google-icon" aria-hidden="true">
//           G
//         </span>
//       ) : (
//         <span className="linkedin-icon" aria-hidden="true">
//           in
//         </span>
//       )}
//       <span>{children}</span>
//     </button>
//   );
// }

// export default function SignUp() {
//   const [accountType, setAccountType] = useState("candidate");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");
//   const [acceptedTerms, setAcceptedTerms] = useState(false);
//   const [message, setMessage] = useState("");

//   const isCandidate = accountType === "candidate";

//   function handleSubmit(event) {
//     event.preventDefault();
//     setMessage("");

//     if (password.length < 8) {
//       setMessage("Password must contain at least 8 characters.");
//       return;
//     }

//     if (password !== confirmPassword) {
//       setMessage("Your passwords do not match.");
//       return;
//     }

//     if (!acceptedTerms) {
//       setMessage("Please accept the terms and privacy policy.");
//       return;
//     }

//     // Connect this handler to your registration API.
//     setMessage(
//       `Registration details validated for ${email}.`
//     );

//     console.log({
//       accountType,
//       email,
//       password,
//       acceptedTerms,
//     });
//   }

//   function handleSocialSignUp(provider) {
//     // Replace with your Google or LinkedIn OAuth flow.
//     setMessage(
//       `${provider} sign-up requires OAuth configuration.`
//     );
//   }

//   return (
//     <main className="signup-page">
//       <PromoPanel />

//       <section className="signup-panel">
//         <div className="signup-content">
//           <header className="signup-header">
//             <h1 style={{color: "black"}}>Create your account</h1>
//             <p>
//               It’s free. You’ll set up your profile right after this.
//             </p>
//           </header>

//           <div
//             className="account-options"
//             role="group"
//             aria-label="Account type"
//           >
//             <button
//               type="button"
//               className={`account-card ${
//                 isCandidate ? "selected" : ""
//               }`}
//               aria-pressed={isCandidate}
//               onClick={() => {
//                 setAccountType("candidate");
//                 setMessage("");
//               }}
//             >
//               <SearchIcon />
//               <span>For Candidates</span>
//             </button>

//             <button
//               type="button"
//               className={`account-card ${
//                 !isCandidate ? "selected" : ""
//               }`}
//               aria-pressed={!isCandidate}
//               onClick={() => {
//                 setAccountType("employer");
//                 setMessage("");
//               }}
//             >
//               <BriefcaseIcon />
//               <span>For Employers</span>
//             </button>
//           </div>

//           <div className="social-options">
//             <SocialButton
//               provider="google"
//               onClick={() => handleSocialSignUp("Google")}
//             >
//               Sign up with Google
//             </SocialButton>

//             <SocialButton
//               provider="linkedin"
//               onClick={() => handleSocialSignUp("LinkedIn")}
//             >
//               Sign up with LinkedIn
//             </SocialButton>
//           </div>

//           <div className="divider">
//             <span />
//             <p>or use your email</p>
//             <span />
//           </div>

//           <form onSubmit={handleSubmit} noValidate>
//             <div className="form-field">
//               <label htmlFor="email">Email address</label>
//               <input
//                 id="email"
//                 type="email"
//                 placeholder="you@example.com"
//                 autoComplete="email"
//                 value={email}
//                 onChange={(event) => setEmail(event.target.value)}
//                 required
//               />
//             </div>

//             <div className="form-field">
//               <label htmlFor="password">Password</label>
//               <input
//                 id="password"
//                 type="password"
//                 placeholder="At least 8 characters"
//                 autoComplete="new-password"
//                 minLength={8}
//                 value={password}
//                 onChange={(event) =>
//                   setPassword(event.target.value)
//                 }
//                 required
//               />
//             </div>

//             <div className="form-field">
//               <label htmlFor="confirm-password">
//                 Confirm password
//               </label>
//               <input
//                 id="confirm-password"
//                 type="password"
//                 placeholder="Type it again"
//                 autoComplete="new-password"
//                 value={confirmPassword}
//                 onChange={(event) =>
//                   setConfirmPassword(event.target.value)
//                 }
//                 required
//               />
//             </div>

//             <label className="terms-row">
//               <input
//                 type="checkbox"
//                 checked={acceptedTerms}
//                 onChange={(event) =>
//                   setAcceptedTerms(event.target.checked)
//                 }
//               />
//               <span>
//                 I agree to the{" "}
//                 <a href="/terms">Terms of use</a> and{" "}
//                 <a href="/privacy">Privacy policy</a>, and to my
//                 details being shared with employers I apply to.
//               </span>
//             </label>

//             {message && (
//               <p
//                 className="form-message"
//                 role="status"
//                 aria-live="polite"
//               >
//                 {message}
//               </p>
//             )}

//             <button className="submit-button" type="submit">
//               Submit
//             </button>
//           </form>

//           <p className="signin-prompt">
//             Already have an account?{" "}
//             <a href="/login">Sign in</a>
//           </p>
//         </div>
//       </section>
//     </main>
//   );
// }
