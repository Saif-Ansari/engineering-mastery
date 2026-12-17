import { useState } from "react";
import "./experiments.css";
const items = [
  { id: 1, title: "Review" },
  { id: 2, title: "Ship" },
  { id: 3, title: "Plan" },
];
export function PropsLab() {
  const [mode, setMode] = useState<"one" | "all" | "none">("none");
  const next = items.map((item) =>
    mode === "none"
      ? item
      : item.id === 2
        ? { ...item, title: "Publish" }
        : mode === "all"
          ? { ...item }
          : item,
  );
  return (
    <section className="experiment" aria-label="Compare task references">
      <div className="lab-head">
        <strong>Rename task 2</strong>
        <button onClick={() => setMode("none")}>Reset</button>
      </div>
      <div className="lab-actions">
        <button aria-pressed={mode === "all"} onClick={() => setMode("all")}>
          Copy all tasks
        </button>
        <button aria-pressed={mode === "one"} onClick={() => setMode("one")}>
          Copy edited task
        </button>
      </div>
      <div role="status" aria-atomic="true">
        {next.map((item, i) => (
          <div key={item.id} className="lab-pair">
            <strong>{item.title}</strong>→
            <span>
              {Object.is(item, items[i]) ? "Same object" : "New object"}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
