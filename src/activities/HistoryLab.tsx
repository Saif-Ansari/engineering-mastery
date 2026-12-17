import { useState } from "react";
import "./experiments.css";
const start = {
  past: [] as string[],
  current: "Draft",
  future: [] as string[],
};
export function HistoryLab() {
  const [history, setHistory] = useState(start);
  const { past, current, future } = history;
  function edit(title: string) {
    setHistory({ past: [...past, current], current: title, future: [] });
  }
  return (
    <section className="experiment" aria-label="Undo and redo">
      <div className="lab-head">
        <strong>Rename a task</strong>
        <button onClick={() => setHistory(start)}>Reset</button>
      </div>
      <div className="lab-actions">
        {["Review", "Publish"].map((title) => (
          <button
            key={title}
            disabled={title === current}
            onClick={() => edit(title)}
          >
            Set {title}
          </button>
        ))}
      </div>
      <div role="status" aria-atomic="true">
        <p>Past · {past.join(" → ") || "empty"}</p>
        <strong>Now · {current}</strong>
        <p>Redo · {future.join(" → ") || "empty"}</p>
      </div>
      <div className="lab-actions">
        <button
          disabled={!past.length}
          onClick={() =>
            setHistory({
              past: past.slice(0, -1),
              current: past[past.length - 1],
              future: [...future, current],
            })
          }
        >
          Undo
        </button>
        <button
          disabled={!future.length}
          onClick={() =>
            setHistory({
              past: [...past, current],
              current: future[future.length - 1],
              future: future.slice(0, -1),
            })
          }
        >
          Redo
        </button>
      </div>
    </section>
  );
}
