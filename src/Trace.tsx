import { useState } from "react";
const lines = [
  "console.log(1);",
  "setTimeout(() => console.log(2), 0);",
  "Promise.resolve()",
  "  .then(() => console.log(3))",
  "  .then(() => console.log(4));",
  "(async () => {",
  "  console.log(5);",
  "  await null;",
  "  console.log(6);",
  "})();",
  "console.log(7);",
];
const steps: [number, string, string, string, string][] = [
  [-1, "", "", "", "Predict the order, then follow each step."],
  [0, "1", "", "", "The script logs 1 immediately."],
  [
    1,
    "1",
    "",
    "2",
    "Start the timer. Its callback must wait for a later task.",
  ],
  [
    3,
    "1",
    "3",
    "2",
    "Queue the first handler. The promise it returns is still pending.",
  ],
  [6, "1 5", "3", "2", "The async function starts synchronously and prints 5."],
  [
    7,
    "1 5",
    "3 → 6",
    "2",
    "Even awaiting null queues the continuation behind 3.",
  ],
  [
    10,
    "1 5 7",
    "3 → 6",
    "2",
    "The script ends. Now drain the microtask queue.",
  ],
  [
    3,
    "1 5 7 3",
    "6 → 4",
    "2",
    "The first handler finishes, so 4 joins behind 6.",
  ],
  [8, "1 5 7 3 6", "4", "2", "The async function resumes and prints 6."],
  [
    4,
    "1 5 7 3 6 4",
    "",
    "2",
    "The second handler prints 4. No microtasks remain.",
  ],
  [
    1,
    "1 5 7 3 6 4 2",
    "",
    "",
    "The timer callback runs as a separate task and prints 2.",
  ],
];
export default function Trace() {
  const [step, set] = useState(0);
  const [line, out, micro, timer, why] = steps[step];
  return (
    <>
      <div className="trace">
        <pre>
          <code>
            {lines.map((s, i) => (
              <span key={i} className={line === i ? "lit" : ""}>
                {s}
                {"\n"}
              </span>
            ))}
          </code>
        </pre>
        <div>
          <div aria-live="polite">
            <small>Output</small>
            <strong>{out || "—"}</strong>
            <small>Microtasks</small>
            {micro || "—"} · Timer callback {timer || "—"}
            <p>{why}</p>
          </div>
          <div className="tools">
            <button disabled={!step} onClick={() => set(step - 1)}>
              Back
            </button>
            {step}/10
            <button onClick={() => set((step + 1) % steps.length)}>
              {step === 10 ? "Replay" : "Next step"}
            </button>
          </div>
        </div>
      </div>
      <details>
        <summary>Read all ten steps</summary>
        <ol>
          {steps.slice(1).map(([, output, , , text], i) => (
            <li key={i}>
              {text} Output <code>{output}</code>
            </li>
          ))}
        </ol>
      </details>
    </>
  );
}
