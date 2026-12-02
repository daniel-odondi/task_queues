
import { Bell, ChevronDown } from "lucide-react";
import { Container, Nav, Image } from "react-bootstrap";


function CandidateHeader() {
  const navItems = [
    { label: "Dashboard", href: "/dashboard" },
    { label: "Find jobs", href: "/jobs" },
    { label: "My applications", href: "/applications" },
    { label: "Interviews", href: "/interviews" },
    { label: "My profile", href: "/profile" },
  ];

  return (
    <header className="candidate-header">
      <Container
        fluid
        className="candidate-header-inner d-flex align-items-center flex-nowrap"
      >
        {/* Logo */}
        <a href="/dashboard" className="candidate-brand">
          <Image
            src="/supply-chain-jobs-logo.png"
            alt="Supply Chain Jobs"
            className="candidate-logo"
          />
        </a>

        {/* Main navigation */}
        <Nav className="candidate-navigation flex-nowrap">
          {navItems.map((item) => (
            <Nav.Link
              key={item.label}
              href={item.href}
              className="candidate-nav-link"
            >
              {item.label}
            </Nav.Link>
          ))}
        </Nav>

        {/* Candidate actions */}
        <div className="candidate-actions d-flex align-items-center flex-nowrap">
          <button
            type="button"
            className="notification-button"
            aria-label="Notifications"
          >
            <Bell size={23} strokeWidth={2.3} />
          </button>

          <button
            type="button"
            className="candidate-account d-flex align-items-center"
            aria-label="Jane Wanjiku account menu"
          >
            <span className="candidate-avatar">JW</span>

            <span className="candidate-name">
              Jane Wanjiku
            </span>

            <ChevronDown
              size={16}
              strokeWidth={1.8}
              className="account-chevron"
            />
          </button>
        </div>
      </Container>
    </header>
  );
}

export default CandidateHeader;










// import { Bell, ChevronDown } from "lucide-react";
// import { Container, Nav, Image } from "react-bootstrap";

// function CandidateHeader() {
//   const navItems = [
//     { label: "Dashboard", href: "/dashboard" },
//     { label: "Find jobs", href: "/jobs" },
//     { label: "My applications", href: "/applications" },
//     { label: "Interviews", href: "/interviews" },
//     { label: "My profile", href: "/profile" },
//   ];

//   return (
//     <header className="candidate-header">
//       <Container d-flex fluid className="candidate-header-inner">
//         {/* Logo */}
//         <a href="/dashboard" className="candidate-brand">
//           <Image
//             src="/supply-chain-jobs-logo.png"
//             alt="Supply Chain Jobs"
//             className="candidate-logo"
//           />
//         </a>

//         {/* Main navigation */}
//         <Nav className="candidate-navigation">
//           {navItems.map((item) => (
//             <Nav.Link
//               key={item.label}
//               href={item.href}
//               className={`candidate-nav-link ${
//                 item.label === "Find jobs" ? "selected-nav" : ""
//               }`}
//             >
//               {item.label}
//             </Nav.Link>
//           ))}
//         </Nav>

//         {/* Candidate actions */}
//         <div className="candidate-actions">
//           <button
//             type="button"
//             className="notification-button"
//             aria-label="Notifications"
//           >
//             <Bell size={19} strokeWidth={2.3} />
//           </button>

//           <button
//             type="button"
//             className="candidate-account"
//             aria-label="Jane Wanjiku account menu"
//           >
//             <span className="candidate-avatar">JW</span>

//             <span className="candidate-name">
//               Jane Wanjiku
//             </span>

//             <ChevronDown
//               size={16}
//               strokeWidth={1.8}
//               className="account-chevron"
//             />
//           </button>
//         </div>
//       </Container>
//     </header>
//   );
// }

// export default CandidateHeader;
