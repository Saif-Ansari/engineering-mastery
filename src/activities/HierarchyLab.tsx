import { useState } from "react";

export function HierarchyLab() {
  const [grouped, setGrouped] = useState(false);
  const project = "Storefront";
  const title = "Review checkout";
  const action = {
    padding: "6px 12px",
    border: "1px solid var(--line)",
    borderRadius: 6,
  };
  return (
    <section className="experiment" aria-label="Compare review card layouts">
      <div className="lab-actions">
        {["Project first", "Task first"].map((name, index) => (
          <button
            key={name}
            type="button"
            aria-pressed={grouped === !!index}
            onClick={() => setGrouped(index === 1)}
          >
            {name}
          </button>
        ))}
      </div>
      <div
        role="status"
        aria-atomic="true"
        style={{ background: "var(--page)", padding: 16, borderRadius: 10 }}
      >
        <strong style={{ display: "block", fontSize: "1.25em" }}>
          {grouped ? title : project}
        </strong>
        <div style={{ marginBlock: grouped ? "4px 20px" : "16px" }}>
          {grouped ? (
            <>
              <b>Due in 1 hour</b> · {project}
            </>
          ) : (
            <>{title} · Due in 1 hour</>
          )}
        </div>
        <div
          className="lab-head"
          style={{ justifyContent: "flex-start", marginBottom: 0 }}
        >
          <span
            style={
              grouped
                ? {
                    ...action,
                    background: "var(--accent)",
                    color: "var(--page)",
                  }
                : action
            }
          >
            Review now
          </span>
          <span style={grouped ? { padding: 6 } : action}>View history</span>
        </div>
      </div>
    </section>
  );
}
