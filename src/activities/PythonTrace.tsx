import { useState } from "react";

const lines = [
  "statuses = [200, 404, 500, 200, 503]",
  "",
  "failed = 0",
  "for status in statuses:",
  "    if status >= 500:",
  "        failed = failed + 1",
  "",
  'print("Checked", len(statuses), "responses")',
  'print("Server errors:", failed)',
];
// Highlighted line, status, failed, terminal output, explanation.
const steps = [
  [-1, "", "", "", "Predict the two lines of output, then follow each step."],
  [0, "", "", "", "Python stores five status codes under the name statuses."],
  [2, "", "0", "", "The counter starts at 0. Nothing has been printed yet."],
  [
    4,
    "200",
    "0",
    "",
    "The loop hands over the first code. 200 is below 500, so Python skips the indented line.",
  ],
  [
    4,
    "404",
    "0",
    "",
    "404 is an error, but it is below 500. The count stays at 0.",
  ],
  [
    5,
    "500",
    "1",
    "",
    "500 passes the check. Python runs the indented line and the count becomes 1.",
  ],
  [4, "200", "1", "", "Another 200. Python skips the indented line again."],
  [
    5,
    "503",
    "2",
    "",
    "503 passes the check and the count becomes 2. No codes are left, so the loop ends.",
  ],
  [
    7,
    "503",
    "2",
    "Checked 5 responses",
    "The first print runs once, after the loop. len counts the five codes.",
  ],
  [
    8,
    "503",
    "2",
    "Checked 5 responses\nServer errors: 2",
    "The last line prints the count. Python reaches the end of the file and the program ends.",
  ],
] as const;
const last = steps.length - 1;

export function PythonTrace() {
  const [step, set] = useState(0);
  const [line, status, failed, output, why] = steps[step];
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
            status {status || "—"} · failed {failed || "—"}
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
        <summary>Read all nine steps</summary>
        <ol>
          {steps.slice(1).map(([, s, f, out, text], i) => (
            <li key={i}>
              {text} status {s || "not set"}, failed {f || "not set"}, output{" "}
              {out ? <code>{out.replace("\n", " / ")}</code> : "none"}.
            </li>
          ))}
        </ol>
      </details>
    </>
  );
}
