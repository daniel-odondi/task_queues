
import { useState } from "react";
import {
  Container,
  Row,
  Col,
  Form,
  Button,
} from "react-bootstrap";
import { Check, Eye, EyeOff } from "lucide-react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter your email address and password.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    // Replace with your Django REST Framework login request.
    console.log({
      email,
      password,
      rememberMe,
    });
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
        <Col lg={8} className="login-main">
          <div className="login-container">

            <header className="login-header">
              <h2>Welcome back</h2>
              <p>
                Sign in to see your applications, saved jobs and
                interview invites.
              </p>
            </header>

            {/* Social sign-in buttons */}
            <div className="social-buttons">
              <Button
                type="button"
                variant="outline-light"
                className="social-button"
                onClick={() => console.log("Google OAuth required")}
              >
                <span className="google-icon">G</span>
                Continue with Google
              </Button>

              <Button
                type="button"
                variant="outline-light"
                className="social-button"
                onClick={() => console.log("LinkedIn OAuth required")}
              >
                <span className="linkedin-icon">in</span>
                Continue with LinkedIn
              </Button>
            </div>

            {/* Divider */}
            <div className="login-divider">
              <span />
              <span>or use your email</span>
              <span />
            </div>

            {/* Email and password form */}
            <Form onSubmit={handleSubmit} noValidate>
              <Form.Group className="mb-4" controlId="loginEmail">
                <Form.Label>Email address</Form.Label>
                <Form.Control
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="login-input"
                />
              </Form.Group>

              <Form.Group className="password-group" controlId="loginPassword">
                <Form.Label>Password</Form.Label>

                <div className="password-wrapper">
                  <Form.Control
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    className="login-input"
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    onClick={() => setShowPassword((previous) => !previous)}
                  >
                    {showPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </Form.Group>

              {/* Remember me and forgot password */}
              <div className="form-options">
                <Form.Check
                  id="rememberMe"
                  type="checkbox"
                  label="Remember me"
                  checked={rememberMe}
                  onChange={(event) =>
                    setRememberMe(event.target.checked)
                  }
                />

                <a href="/forgot-password" className="text-link">
                  Forgot password?
                </a>
              </div>

              {error && (
                <p className="login-error" role="alert">
                  {error}
                </p>
              )}

              <Button
                type="submit"
                className="sign-in-button"
              >
                Sign in
              </Button>
            </Form>

            <p className="signup-prompt">
              New here?{" "}
              <a href="/signup" className="text-link">
                Create an account
              </a>
            </p>

          </div>
        </Col>

      </Row>
    </Container>
  );
}














// import { useState } from "react";
// import { Check, Eye, EyeOff } from "lucide-react";

// export default function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [rememberMe, setRememberMe] = useState(false);
//   const [showPassword, setShowPassword] = useState(false);
//   const [error, setError] = useState("");

//   function handleSubmit(event) {
//     event.preventDefault();
//     setError("");

//     const normalizedEmail = email.trim();

//     if (!normalizedEmail || !password) {
//       setError("Please enter your email and password.");
//       return;
//     }

//     const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//     if (!emailPattern.test(normalizedEmail)) {
//       setError("Please enter a valid email address.");
//       return;
//     }

//     // TODO: Connect your authentication API here.
//     // Do not log passwords or store them in browser storage.
//     console.log("Login form submitted:", {
//       email: normalizedEmail,
//       rememberMe,
//     });
//   }

//   function handleSocialLogin(provider) {
//     // TODO: Redirect to your configured OAuth authentication flow.
//     console.log(`Sign in with ${provider}`);
//   }

//   return (
//     <main className="login-page">
//       {/* Left promotional panel */}
//       <aside className="login-sidebar">
//         <a
//           href="/"
//           className="brand-logo"
//           aria-label="Supply Chain Jobs home"
//         >
//           <span className="logo-arc logo-arc-green" />
//           <span className="logo-small">SUPPLY</span>
//           <span className="logo-small logo-chain">CHAIN</span>
//           <span className="logo-jobs">JOBS</span>
//           <span className="logo-arc logo-arc-black" />
//         </a>

//         <div className="sidebar-content">
//           <img
//             className="hero-image"
//             src="/photo1.png"
//             alt="A professional checking job opportunities on her phone"
//           />

//           <h1 style={{color: "black"}}>
//             Supply chain careers
//             <br />
//             start here
//           </h1>

//           <ul className="benefits-list">
//             <li>
//               <span className="benefit-check">
//                 <Check size={15} strokeWidth={3} />
//               </span>
//               <span>Jobs in supply chain only</span>
//             </li>

//             <li>
//               <span className="benefit-check">
//                 <Check size={15} strokeWidth={3} />
//               </span>
//               <span>One profile for every application</span>
//             </li>

//             <li>
//               <span className="benefit-check">
//                 <Check size={15} strokeWidth={3} />
//               </span>
//               <span>Fair, scored interviews</span>
//             </li>
//           </ul>
//         </div>

//         <footer className="sidebar-footer">
//           © 2026 Supply Chain Jobs. All rights reserved.
//         </footer>
//       </aside>

//       {/* Right login panel */}
//       <section className="login-main">
//         <div className="login-container">
//           <header className="login-header">
//             <h2 style={{color: "black"}}>Welcome back</h2>
//             <p>
//               Sign in to see your applications, saved jobs and interview
//               invites.
//             </p>
//           </header>

//           <div className="social-buttons">
//             <button
//               type="button"
//               className="social-button"
//               onClick={() => handleSocialLogin("Google")}
//             >
//               <span className="google-icon" aria-hidden="true">
//                 G
//               </span>
//               <span>Continue with Google</span>
//             </button>

//             <button
//               type="button"
//               className="social-button"
//               onClick={() => handleSocialLogin("LinkedIn")}
//             >
//               <span className="linkedin-icon" aria-label="LinkedIn">
//                 in
//               </span>
//               <span>Continue with LinkedIn</span>
//             </button>
//           </div>

//           <div className="divider">
//             <span />
//             <span className="divider-text">or use your email</span>
//             <span />
//           </div>

//           <form onSubmit={handleSubmit} noValidate>
//             <div className="form-group">
//               <label htmlFor="email">Email address</label>
//               <input
//                 id="email"
//                 name="email"
//                 type="email"
//                 placeholder="you@example.com"
//                 autoComplete="email"
//                 value={email}
//                 onChange={(event) => setEmail(event.target.value)}
//               />
//             </div>

//             <div className="form-group password-group">
//               <label htmlFor="password">Password</label>

//               <div className="password-input-wrapper">
//                 <input
//                   id="password"
//                   name="password"
//                   type={showPassword ? "text" : "password"}
//                   placeholder="Enter your password"
//                   autoComplete="current-password"
//                   value={password}
//                   onChange={(event) => setPassword(event.target.value)}
//                 />

//                 <button
//                   type="button"
//                   className="password-toggle"
//                   onClick={() => setShowPassword((visible) => !visible)}
//                   aria-label={
//                     showPassword ? "Hide password" : "Show password"
//                   }
//                 >
//                   {showPassword ? (
//                     <EyeOff size={18} />
//                   ) : (
//                     <Eye size={18} />
//                   )}
//                 </button>
//               </div>
//             </div>

//             <div className="form-options">
//               <label className="remember-label">
//                 <input
//                   type="checkbox"
//                   checked={rememberMe}
//                   onChange={(event) =>
//                     setRememberMe(event.target.checked)
//                   }
//                 />
//                 <span>Remember me</span>
//               </label>

//               <a href="/forgot-password" className="text-link">
//                 Forgot password?
//               </a>
//             </div>

//             {error && (
//               <p className="form-error" role="alert">
//                 {error}
//               </p>
//             )}

//             <button type="submit" className="sign-in-button">
//               Sign in
//             </button>
//           </form>

//           <p className="signup-prompt">
//             New here?{" "}
//             <a href="/signup" className="text-link">
//               Create an account
//             </a>
//           </p>
//         </div>
//       </section>
//     </main>
//   );
// }
