import { useState } from "react";

// A scripted walk through a short Python file. The page runs no Python:
// each step records what a real run showed after that line.
type Step = { line: number; values?: string; output?: string; why: string };

export function PythonSteps({
  lines,
  steps,
}: {
  lines: string[];
  steps: Step[];
}) {
  const [step, set] = useState(0);
  const last = steps.length - 1;
  const { line, values, output, why } = steps[step];
  return (
    <>
      <div className="trace">
        <pre>
          <code>
            {lines.map((text, i) => (
              <span key={i} className={line === i ? "lit" : ""}>
                {text}
                {"\n"}
              </span>
            ))}
          </code>
        </pre>
        <div>
          <div aria-live="polite">
            <small>Simulated run · Terminal output</small>
            <strong style={{ whiteSpace: "pre-line" }}>{output || "—"}</strong>
            <small>Values in memory</small>
            {values || "—"}
            <p>{why}</p>
          </div>
          <div className="tools">
            <button disabled={!step} onClick={() => set(step - 1)}>
              Back
            </button>
            {step}/{last}
            <button onClick={() => set(step === last ? 0 : step + 1)}>
              {step === last ? "Replay" : "Next step"}
            </button>
          </div>
        </div>
      </div>
      <details>
        <summary>Read all {last} steps</summary>
        <ol>
          {steps.slice(1).map((s, i) => (
            <li key={i}>
              {s.why} Values: {s.values || "none yet"}. Output:{" "}
              {s.output ? <code>{s.output}</code> : "none"}.
            </li>
          ))}
        </ol>
      </details>
    </>
  );
}
