import { useState } from "react";
import "./experiments.css";

type Scenario = { label: string; result: string; explanation: string };
export function ScenarioLab({
  title,
  prompt,
  options,
}: {
  title: string;
  prompt: string;
  options: Scenario[];
}) {
  const [choice, setChoice] = useState<number | null>(null);
  const selected = choice === null ? null : options[choice];
  return (
    <section className="experiment" aria-label={title}>
      <div className="lab-head">
        <strong>{title}</strong>
        <button onClick={() => setChoice(null)}>Reset</button>
      </div>
      <p>{prompt}</p>
      <div className="lab-actions">
        {options.map((option, i) => (
          <button
            key={option.label}
            aria-pressed={i === choice}
            onClick={() => setChoice(i)}
          >
            {option.label}
          </button>
        ))}
      </div>
      <div role="status" aria-atomic="true">
        {selected && (
          <>
            <strong>{selected.result}</strong>
            <p>{selected.explanation}</p>
          </>
        )}
      </div>
    </section>
  );
}

export function LookupLab() {
  const [size, setSize] = useState(10);
  const [many, setMany] = useState(false);
  const rows = Array.from({ length: size }, (_, id) => ({ id }));
  const ids = many ? rows.map((row) => row.id) : [size - 1];
  let tests = 0;
  const scanned = ids.map((id) =>
    rows.find((row) => {
      tests++;
      return row.id === id;
    }),
  );
  const index = new Map(rows.map((row) => [row.id, row]));
  const indexed = ids.map((id) => index.get(id));
  return (
    <section className="experiment" aria-label="Lookup comparison">
      <div className="lab-head">
        <strong>Count the work</strong>
        <button
          onClick={() => {
            setSize(10);
            setMany(false);
          }}
        >
          Reset
        </button>
      </div>
      <div className="lab-actions">
        {[10, 100, 1000].map((n) => (
          <button key={n} aria-pressed={size === n} onClick={() => setSize(n)}>
            {n} rows
          </button>
        ))}
      </div>
      <div className="lab-actions">
        <button aria-pressed={!many} onClick={() => setMany(false)}>
          Last ID once
        </button>
        <button aria-pressed={many} onClick={() => setMany(true)}>
          Every ID once
        </button>
      </div>
      <div role="status" aria-atomic="true">
        <p>
          <code>find</code> · {tests.toLocaleString("en-US")} comparisons
        </p>
        <p>
          <code>Map</code> · {index.size} entries built + {indexed.length}{" "}
          lookups
        </p>
        <p>
          {scanned.every((row, i) => row === indexed[i])
            ? "Both return the same records. "
            : "Results differ. "}
          {many
            ? "Each scan starts from the beginning. The index is built once and reused."
            : "Building an index for a single search also visits every row and needs extra memory."}
        </p>
      </div>
    </section>
  );
}
