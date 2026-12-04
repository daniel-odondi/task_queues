
import { useMemo, useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Form,
  Badge,
  ProgressBar,
} from "react-bootstrap";
import {
  LockKeyhole,
  Video,
  CalendarDays,
  Clock3,
  CheckCircle2,
  FileText,
  ChevronRight,
} from "lucide-react";
import "../CandidateInterview.css";

const initialCandidates = [
  {
    id: 1,
    name: "Brian Mutua",
    initials: "BM",
    time: "10:00 AM",
    status: "Completed",
    scores: [8, 7, 8, 8],
    notes: "",
  },
  {
    id: 2,
    name: "Otieno Kamau",
    initials: "OK",
    time: "10:30 AM",
    status: "In progress",
    scores: [8, 8, 9, 7],
    notes: "",
  },
  {
    id: 3,
    name: "Jane Wanjiku",
    initials: "JW",
    time: "11:00 AM",
    status: "Upcoming",
    scores: [0, 0, 0, 0],
    notes: "",
  },
];

const criteria = [
  {
    id: "technical",
    label: "Technical knowledge",
    description: "Understanding of logistics and supply chain operations",
  },
  {
    id: "problemSolving",
    label: "Problem solving",
    description: "Ability to analyze challenges and find solutions",
  },
  {
    id: "communication",
    label: "Communication",
    description: "Clarity, listening and professional communication",
  },
  {
    id: "cultureFit",
    label: "Culture fit",
    description: "Teamwork, adaptability and professional values",
  },
];

function InterviewBanner() {
  return (
    <Card className="interview-banner border-0">
      <Card.Body className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
        <div className="d-flex align-items-start gap-3">
          <div className="banner-icon">
            <LockKeyhole size={21} />
          </div>

          <div>
            <div className="banner-eyebrow">
              CANDIDATE INTERVIEW
            </div>

            <h1 className="banner-title">
              Logistics Coordinator interview
            </h1>

            <p className="banner-company">
              Coastal Freight Ltd
            </p>

            <div className="banner-meta">
              <span>
                <CalendarDays size={15} />
                Friday 5 Dec
              </span>

              <span>
                <Clock3 size={15} />
                From 10:00 AM
              </span>
            </div>

            <div className="banner-private">
              <LockKeyhole size={13} />
              You can only see this interview
            </div>
          </div>
        </div>

        <Button
          className="join-meeting-button"
          onClick={() =>
            alert("Connect this button to your interview meeting URL.")
          }
        >
          <Video size={17} />
          Join meeting
        </Button>
      </Card.Body>
    </Card>
  );
}

function CandidateList({ candidates, selectedId, onSelect }) {
  return (
    <Card className="candidate-panel h-100">
      <Card.Body className="p-3">
        <div className="d-flex align-items-center justify-content-between mb-3">
          <h2 className="panel-heading mb-0">Candidates</h2>
          <Badge bg="light" text="dark" className="candidate-count">
            {candidates.length}
          </Badge>
        </div>

        <p className="panel-subtitle">
          Select a candidate to evaluate.
        </p>

        <div className="candidate-list">
          {candidates.map((candidate) => {
            const selected = candidate.id === selectedId;

            return (
              <button
                type="button"
                key={candidate.id}
                className={`candidate-card ${
                  selected ? "candidate-card-active" : ""
                }`}
                onClick={() => onSelect(candidate.id)}
              >
                <div className="candidate-card-top">
                  <div className="candidate-avatar">
                    {candidate.initials}
                  </div>

                  <div className="candidate-details">
                    <div className="candidate-name">
                      {candidate.name}
                    </div>
                    <div className="candidate-time">
                      {candidate.time}
                    </div>
                  </div>

                  <ChevronRight size={16} className="candidate-arrow" />
                </div>

                <div className="candidate-status-row">
                  <span
                    className={`status-dot status-${candidate.status
                      .toLowerCase()
                      .replace(" ", "-")}`}
                  />
                  <span className="candidate-status">
                    {candidate.status}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="candidate-sidebar-note">
          <LockKeyhole size={15} />
          <span>Candidate evaluations are private.</span>
        </div>
      </Card.Body>
    </Card>
  );
}

function ScoreSection({ candidate, onScoreChange, onNotesChange }) {
  return (
    <Card className="evaluation-panel border-0">
      <Card.Body className="p-3 p-md-4">
        <div className="evaluation-heading-row">
          <div>
            <div className="section-eyebrow">EVALUATION FORM</div>
            <h2 className="evaluation-title">
              Interview scorecard
            </h2>
            <p className="evaluation-subtitle">
              Rate the candidate against each criterion.
            </p>
          </div>

          <div className="score-icon">
            <FileText size={21} />
          </div>
        </div>

        <div className="evaluation-candidate">
          <div className="candidate-avatar evaluation-avatar">
            {candidate.initials}
          </div>

          <div>
            <div className="evaluation-candidate-name">
              {candidate.name}
            </div>
            <div className="evaluation-candidate-role">
              Logistics Coordinator candidate
            </div>
          </div>
        </div>

        <div className="score-legend">
          <span>Evaluation criteria</span>
          <span>Score out of 10</span>
        </div>

        {criteria.map((criterion, index) => (
          <div className="score-row" key={criterion.id}>
            <div className="score-row-heading">
              <div>
                <div className="criterion-label">
                  {criterion.label}
                </div>
                <div className="criterion-description">
                  {criterion.description}
                </div>
              </div>

              <div className="criterion-score">
                {candidate.scores[index] || "—"}
                <span>/10</span>
              </div>
            </div>

            <div
              className="score-options"
              role="group"
              aria-label={`Rate ${criterion.label}`}
            >
              {Array.from({ length: 10 }, (_, i) => i + 1).map(
                (score) => (
                  <button
                    key={score}
                    type="button"
                    className={`score-option ${
                      candidate.scores[index] === score
                        ? "score-option-active"
                        : ""
                    }`}
                    aria-pressed={candidate.scores[index] === score}
                    aria-label={`${score} out of 10 for ${criterion.label}`}
                    onClick={() => onScoreChange(index, score)}
                  >
                    {score}
                  </button>
                )
              )}
            </div>
          </div>
        ))}

        <Form.Group className="notes-group" controlId="interviewNotes">
          <Form.Label className="notes-label">
            Interview notes
          </Form.Label>

          <Form.Control
            as="textarea"
            rows={4}
            value={candidate.notes}
            onChange={(event) => onNotesChange(event.target.value)}
            placeholder="Add observations, strengths, areas for improvement..."
            className="interview-notes"
          />

          <Form.Text className="notes-help">
            Record relevant observations to support your evaluation.
          </Form.Text>
        </Form.Group>
      </Card.Body>
    </Card>
  );
}

function ScoreSummary({ candidate, onSave }) {
  const total = candidate.scores.reduce((sum, score) => sum + score, 0);
  const percentage = Math.round((total / 40) * 100);
  const allRated = candidate.scores.every((score) => score >= 1 && score <= 10);

  return (
    <Card className="score-summary-panel">
      <Card.Body className="p-3 p-md-4">
        <div className="summary-heading">
          <div>
            <div className="section-eyebrow">LIVE RESULTS</div>
            <h2 className="panel-heading">Score summary</h2>
          </div>

          <div className="summary-status-icon">
            <CheckCircle2 size={19} />
          </div>
        </div>

        <div className="summary-score">
          <span className="summary-total">{total}</span>
          <span className="summary-max">/40</span>
        </div>

        <ProgressBar
          now={percentage}
          className="score-progress"
          aria-label={`Overall score ${percentage}%`}
        />

        <div className="summary-percentage">
          <span>Overall score</span>
          <strong>{percentage}%</strong>
        </div>

        <div className="summary-breakdown">
          {criteria.map((criterion, index) => (
            <div className="breakdown-row" key={criterion.id}>
              <span>{criterion.label}</span>
              <strong>
                {candidate.scores[index] || 0}
                <span>/10</span>
              </strong>
            </div>
          ))}
        </div>

        <div className="summary-note">
          {allRated
            ? "All four criteria have been rated."
            : "Rate all four criteria to complete the scorecard."}
        </div>

        <Button
          className="save-evaluation-button"
          onClick={onSave}
          disabled={!allRated}
        >
          Save evaluation
        </Button>

        <p className="summary-disclaimer">
          Review your scores and notes before saving.
        </p>
      </Card.Body>
    </Card>
  );
}

export default function CandidateInterview() {
  const [candidates, setCandidates] = useState(initialCandidates);
  const [selectedId, setSelectedId] = useState(2);

  const selectedCandidate = useMemo(
    () => candidates.find((candidate) => candidate.id === selectedId),
    [candidates, selectedId]
  );

  function updateSelectedCandidate(updates) {
    setCandidates((previous) =>
      previous.map((candidate) =>
        candidate.id === selectedId
          ? { ...candidate, ...updates }
          : candidate
      )
    );
  }

  function handleScoreChange(index, score) {
    const updatedScores = [...selectedCandidate.scores];
    updatedScores[index] = score;

    updateSelectedCandidate({ scores: updatedScores });
  }

  function handleNotesChange(notes) {
    updateSelectedCandidate({ notes });
  }

  function handleSave() {
    updateSelectedCandidate({ status: "Completed" });

    alert(
      `Evaluation saved locally for ${selectedCandidate.name}. Connect your API to persist it.`
    );
  }

  return (
    <Container fluid className="interview-page">
      <div className="interview-page-inner">
        {/* <InterviewBanner /> */}

        <div className="interview-page-heading">
          <div>
            <h2>Candidate evaluations</h2>
            <p>
              Review interviews and record your assessment of each candidate.
            </p>
          </div>

          <Badge bg="light" text="dark" className="private-badge">
            <LockKeyhole size={13} />
            Private session
          </Badge>
        </div>

        <Row className="g-3 g-xl-4 align-items-start">
          <Col xs={12} md={4} xl={3}>
            <CandidateList
              candidates={candidates}
              selectedId={selectedId}
              onSelect={setSelectedId}
            />
          </Col>

          <Col xs={12} md={8} xl={6}>
            <ScoreSection
              candidate={selectedCandidate}
              onScoreChange={handleScoreChange}
              onNotesChange={handleNotesChange}
            />
          </Col>

          <Col xs={12} xl={3}>
            <ScoreSummary
              candidate={selectedCandidate}
              onSave={handleSave}
            />
          </Col>
        </Row>
      </div>
    </Container>
  );
}













// import { useState } from "react";
// import InterviewBanner from "./InterviewBanner";
// import CandidateList from "./CandidateList";
// import ScoreSection from "./ScoreSection";
// import ScoreSummary from "./ScoreSummary";

// const initialCandidates = [
//   {
//     id: 1,
//     name: "Brian Mutua",
//     initials: "BM",
//     time: "10:45 AM",
//     score: 86,
//     status: "scored",
//     scores: {
//       "Technical knowledge": 9,
//       "Problem solving": 8,
//       Communication: 8,
//       "Culture fit": 9,
//     },
//     notes: "",
//   },
//   {
//     id: 2,
//     name: "Otieno Kamau",
//     initials: "OK",
//     time: "10:45 AM",
//     score: null,
//     status: "scoring",
//     scores: {
//       "Technical knowledge": 8,
//       "Problem solving": 7,
//       Communication: 9,
//       "Culture fit": 8,
//     },
//     notes: "",
//   },
//   {
//     id: 3,
//     name: "Jane Wanjiku",
//     initials: "JW",
//     time: "11:30 AM",
//     score: null,
//     status: "pending",
//     scores: {
//       "Technical knowledge": 0,
//       "Problem solving": 0,
//       Communication: 0,
//       "Culture fit": 0,
//     },
//     notes: "",
//   },
// ];

// const categories = [
//   "Technical knowledge",
//   "Problem solving",
//   "Communication",
//   "Culture fit",
// ];

// function CandidateInterview() {
//   const [candidates, setCandidates] = useState(initialCandidates);
//   const [selectedId, setSelectedId] = useState(2);
//   const [notice, setNotice] = useState("");

//   const selectedCandidate = candidates.find(
//     (candidate) => candidate.id === selectedId
//   );

//   const total = categories.reduce(
//     (sum, category) => sum + selectedCandidate.scores[category],
//     0
//   );

//   const maximum = categories.length * 10;
//   const percentage = Math.round((total / maximum) * 100);

//   function updateCandidate(id, updates) {
//     setCandidates((current) =>
//       current.map((candidate) =>
//         candidate.id === id ? { ...candidate, ...updates } : candidate
//       )
//     );
//     setNotice("");
//   }

//   function updateScore(category, value) {
//     const updatedScores = {
//       ...selectedCandidate.scores,
//       [category]: value,
//     };

//     updateCandidate(selectedId, {
//       scores: updatedScores,
//       status: "scoring",
//     });
//   }

//   function updateNotes(value) {
//     updateCandidate(selectedId, { notes: value });
//   }

//   function submitScores() {
//     if (total === 0) {
//       setNotice("Please enter at least one score before submitting.");
//       return;
//     }

//     setCandidates((current) =>
//       current.map((candidate) =>
//         candidate.id === selectedId
//           ? {
//               ...candidate,
//               score: percentage,
//               status: "scored",
//             }
//           : candidate
//       )
//     );

//     setNotice(`Scores submitted for ${selectedCandidate.name}.`);
//   }

//   return (
//     <main className="dashboard">
//       <InterviewBanner />

//       <div className="dashboard-layout">
//         <aside className="sidebar">
//           <CandidateList
//             candidates={candidates}
//             selectedId={selectedId}
//             onSelect={(id) => {
//               setSelectedId(id);
//               setNotice("");
//             }}
//           />
//         </aside>

//         <section className="evaluation-panel">
//           <header className="candidate-header">
//             <h1>{selectedCandidate.name}</h1>

//             <p className="candidate-meta">
//               <span>{selectedCandidate.time}</span>
//               <span className="meta-dot">·</span>
//               <span>Google Meet</span>
//               <span className="meta-dot">·</span>
//               <span>
//                 {selectedCandidate.score !== null
//                   ? `Fremont score ${selectedCandidate.score}%`
//                   : "Scoring now"}
//               </span>
//             </p>
//           </header>

//           <div className="score-sections">
//             {categories.map((category) => (
//               <ScoreSection
//                 key={category}
//                 category={category}
//                 value={selectedCandidate.scores[category]}
//                 onChange={(value) => updateScore(category, value)}
//               />
//             ))}
//           </div>

//           <div className="notes-section">
//             <label htmlFor="interview-notes">Your notes</label>

//             <textarea
//               id="interview-notes"
//               value={selectedCandidate.notes}
//               onChange={(event) => updateNotes(event.target.value)}
//               placeholder="What stood out? Strengths, concerns, follow ups."
//               rows={5}
//             />
//           </div>

//           <ScoreSummary
//             total={total}
//             maximum={maximum}
//             percentage={percentage}
//             onSubmit={submitScores}
//           />

//           {notice && (
//             <p
//               className={`notice ${
//                 notice.startsWith("Scores submitted") ? "success" : "error"
//               }`}
//               role="status"
//             >
//               {notice}
//             </p>
//           )}
//         </section>
//       </div>
//     </main>
//   );
// }

// export default CandidateInterview;
