
export default function InterviewBanner() {
  return (
    <header className="interview-banner">
      <div className="banner-details">
        <svg
          className="lock-icon"
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="4.5" y="10" width="15" height="11" rx="2" />
          <path d="M8 10V7a4 4 0 0 1 8 0v3" />
        </svg>

        <div>
          <p className="banner-title">
            Logistics Coordinator interview, Coastal Freight Ltd
          </p>
          <p className="banner-subtitle">
            Friday 5 Dec, from 10:00 AM
            <span> · </span>
            You can only see this interview
          </p>
        </div>
      </div>

      <button
        type="button"
        className="primary-button join-button"
        onClick={() =>
          window.alert("Connect your Google Meet meeting URL here.")
        }
      >
        Join meeting
      </button>
    </header>
  );
}
