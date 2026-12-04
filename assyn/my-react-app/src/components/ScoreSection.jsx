
export default function ScoreSection({
  category,
  value,
  onChange,
}) {
  return (
    <section className="score-section">
      <div className="score-heading">
        <h3>{category}</h3>
        <span className="score-value">{value} / 10</span>
      </div>

      <div
        className="score-options"
        role="group"
        aria-label={`${category} score`}
      >
        {Array.from({ length: 10 }, (_, index) => index + 1).map(
          (number) => (
            <button
              type="button"
              key={number}
              className={`score-option ${
                number < value
                  ? "score-lower"
                  : number === value
                    ? "score-selected"
                    : "score-unselected"
              }`}
              onClick={() => onChange(number)}
              aria-pressed={number === value}
              aria-label={`${number} out of 10 for ${category}`}
            >
              {number}
            </button>
          )
        )}
      </div>
    </section>
  );
}
