import { useState } from "react";
import "./experiments.css";

const tasks = [
  { id: "login", title: "Fix login" },
  { id: "search", title: "Test search" },
];

function TaskRow({ title }: { title: string }) {
  const [done, setDone] = useState(false);
  return (
    <button aria-pressed={done} onClick={() => setDone(!done)}>
      {done ? "✓ " : ""}
      {title}
    </button>
  );
}

export function KeyExperiment() {
  const [reversed, setReversed] = useState(false);
  const [round, setRound] = useState(0);
  const rows = reversed ? [...tasks].reverse() : tasks;
  return (
    <section className="experiment" aria-label="Compare list keys">
      <div className="lab-head">
        <strong>Which task stays checked?</strong>
        <button
          onClick={() => {
            setReversed(false);
            setRound((r) => r + 1);
          }}
        >
          Reset
        </button>
      </div>
      <p>
        Mark Fix login in both lists. Predict where each checkmark will go, then
        reverse the rows.
      </p>
      <div key={round}>
        {["Task ID", "Array index"].map((strategy) => (
          <div key={strategy} role="group" aria-label={strategy}>
            <small>{strategy}</small>
            <div className="lab-actions">
              {rows.map((task, index) => (
                <TaskRow
                  key={strategy === "Task ID" ? task.id : index}
                  title={task.title}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
      <button onClick={() => setReversed((r) => !r)}>Reverse rows</button>
      <p aria-live="polite">
        {reversed
          ? "Test search is first. The ID keeps each checkmark with its task. The index keeps it in the same slot."
          : "Fix login is first in both lists."}
      </p>
    </section>
  );
}
