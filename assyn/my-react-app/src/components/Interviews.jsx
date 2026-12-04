
import {
  Container,
  Card,
  Button,
  Badge,
  Row,
  Col,
} from "react-bootstrap";

import {
  CircleAlert,
  Clock3,
  Video,
  Users,
  CalendarDays,
  ChevronRight,
} from "lucide-react";

import "../Interviews.css";

export default function Interviews() {
  const pastInterviews = [
    {
      title: "Warehouse Supervisor, Kilima Distribution",
      type: "Panel interview",
      date: "11 Nov 2026",
      status: "Interviewed",
      statusClass: "status-interviewed",
    },
    {
      title: "Last Mile Delivery Lead, Haraka Couriers",
      type: "Panel interview",
      date: "20 Oct 2026",
      status: "Closed",
      statusClass: "status-closed",
    },
  ];

  return (
    <div className="interviews-page">
      <Container fluid className="interviews-container">
        {/* Page heading */}
        <header className="page-header">
          <h1>Interviews</h1>
          <p>
            Everything you need for your upcoming interviews, in one place.
          </p>
        </header>

        {/* Interview reminder banner */}
        <Card className="reminder-card">
          <Row className="align-items-center g-3">
            <Col xs="auto">
              <div className="reminder-icon">
                <CircleAlert size={22} strokeWidth={2} />
              </div>
            </Col>

            <Col>
              <div className="reminder-title">
                Pick a time for your Demand Planner interview
              </div>

              <div className="reminder-description">
                Tamu Foods Kenya <span>·</span> Panel interview{" "}
                <span>·</span> Slots available 7 to 10 Dec
              </div>
            </Col>

            <Col xs={12} md="auto">
              <Button
                className="pick-time-button"
                onClick={() =>
                  alert("Please connect your interview scheduling page.")
                }
              >
                Pick a time
              </Button>
            </Col>
          </Row>
        </Card>

        {/* Upcoming interviews */}
        <section className="interview-section">
          <h2 className="section-title">Upcoming</h2>

          <Card className="upcoming-card">
            <Row className="upcoming-top align-items-center g-3">
              {/* Date badge */}
              <Col xs="auto">
                <div className="date-badge">
                  <span className="date-month">DEC</span>
                  <span className="date-day">3</span>
                </div>
              </Col>

              {/* Interview details */}
              <Col className="interview-details">
                <h3 className="interview-title">
                  Logistics Coordinator, Coastal Freight Ltd
                </h3>

                <div className="interview-meta">
                  <span>
                    <Clock3 size={16} />
                    Thursday 3 Dec, 10:30 AM (EAT)
                  </span>

                  <span>
                    <Video size={16} />
                    Google Meet, 45 minutes
                  </span>

                  <span>
                    <Users size={16} />
                    3 panelists
                  </span>
                </div>
              </Col>

              {/* Meeting action */}
              <Col xs={12} md="auto" className="meeting-action">
                <Button
                  className="join-meeting-button"
                  disabled
                  title="Meeting access opens 10 minutes before the interview"
                >
                  Join meeting
                </Button>

                <div className="meeting-note">
                  Opens 10 minutes before
                </div>
              </Col>
            </Row>

            {/* Preparation panel */}
            <div className="preparation-panel">
              <h4>How to prepare</h4>
              <p>
                The panel will ask about your logistics experience, how you
                solve problems and how you communicate. Have your ID ready,
                test your camera and join from a quiet place.
              </p>
            </div>

            {/* Interview links */}
            <div className="interview-links">
              <button
                type="button"
                onClick={() =>
                  alert("Connect this action to your calendar integration.")
                }
              >
                Add to calendar
              </button>

              <button
                type="button"
                onClick={() =>
                  alert("Connect this action to your rescheduling workflow.")
                }
              >
                Need to reschedule?
              </button>
            </div>
          </Card>
        </section>

        {/* Past interviews */}
        <section className="interview-section past-section">
          <h2 className="section-title">Past</h2>

          <Card className="past-card">
            {pastInterviews.map((interview, index) => (
              <div
                className="past-interview-row"
                key={interview.title}
              >
                <div className="past-interview-details">
                  <h3>{interview.title}</h3>

                  <p>
                    {interview.type}
                    <span>·</span>
                    {interview.date}
                  </p>
                </div>

                <Badge
                  pill
                  className={`interview-status ${interview.statusClass}`}
                >
                  <span className="status-dot" />
                  {interview.status}
                </Badge>
              </div>
            ))}
          </Card>
        </section>
      </Container>
    </div>
  );
}
