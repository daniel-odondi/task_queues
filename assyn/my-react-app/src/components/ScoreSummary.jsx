
export default function ScoreSummary({
  total,
  maximum,
  percentage,
  onSubmit,
}) {
  return (
    <footer className="score-summary">
      <div className="summary-information">
        <p className="summary-score">
          Your score: {total} / {maximum} ({percentage}%)
        </p>

        <p className="summary-caption">
          Only the employer and Fremont see the combined scores
        </p>
      </div>

      <button
        type="button"
        className="primary-button submit-button"
        onClick={onSubmit}
      >
        Submit my scores
      </button>
    </footer>
  );
}
