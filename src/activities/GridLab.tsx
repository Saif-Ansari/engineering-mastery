import { useState } from "react";

export function GridLab() {
  const [width, setWidth] = useState(291);
  return (
    <section className="experiment" aria-label="Fit the cards">
      <strong>Maximum board width</strong>
      <div className="lab-actions">
        {[120, 291, 292, 444].map((size) => (
          <button
            key={size}
            type="button"
            aria-pressed={size === width}
            onClick={() => setWidth(size)}
          >
            {size}px
          </button>
        ))}
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(min(100%, 140px), 1fr))",
          gap: 12,
          width: "100%",
          maxWidth: width,
        }}
      >
        {["Review", "Test", "Ship"].map((title) => (
          <div
            key={title}
            style={{
              border: "1px solid var(--line)",
              padding: 10,
              background: "var(--page)",
              borderRadius: 8,
              overflowWrap: "anywhere",
            }}
          >
            {title}
          </div>
        ))}
      </div>
    </section>
  );
}
