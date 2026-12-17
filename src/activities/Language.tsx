import { useState } from "react";
import "./experiments.css";

export function Bindings() {
  const [count, setCount] = useState(0);
  return (
    <section className="experiment" aria-label="Live binding and snapshot">
      <small>Counter module · simulation</small>
      <pre>
        <code>
          {
            'import { count, increment } from "./counter.js";\nconst snapshot = count;'
          }
        </code>
      </pre>
      <div className="lab-actions">
        <button onClick={() => setCount((n) => n + 1)}>increment()</button>
        <button onClick={() => setCount(0)}>Reset module</button>
      </div>
      <div aria-live="polite">
        <div className="lab-pair">
          <code>count</code>
          <span>→</span>
          <strong>{count}</strong>
        </div>
        <div className="lab-pair">
          <code>snapshot</code>
          <span>→</span>
          <strong>0</strong>
        </div>
        <p>
          {count
            ? "The import still reads the exporter’s binding. The local constant holds the number it read at the start."
            : "Predict which value changes when the exporter increments count."}
        </p>
      </div>
    </section>
  );
}

function* tasks() {
  yield "Login";
  yield "Signup";
  return "Complete";
}

export function Generator() {
  const [iterator, reset] = useState(tasks);
  const [history, record] = useState<string[]>([]);
  function next() {
    const { value, done } = iterator.next();
    record((previous) => [
      ...previous,
      `{ value: ${value === undefined ? "undefined" : JSON.stringify(value)}, done: ${done} }`,
    ]);
  }
  return (
    <section className="experiment" aria-label="Generator execution">
      <small>One iterator · two yields</small>
      <pre>
        <code>
          {
            'function* tasks() {\n  yield "Login";\n  yield "Signup";\n  return "Complete";\n}\nconst it = tasks();'
          }
        </code>
      </pre>
      <div className="lab-actions">
        <button disabled={history.length >= 4} onClick={next}>
          it.next()
        </button>
        <button
          onClick={() => {
            reset(tasks());
            record([]);
          }}
        >
          New iterator
        </button>
      </div>
      <div aria-live="polite">
        {history.length > 0 && (
          <pre>
            <code>{history.join("\n")}</code>
          </pre>
        )}
        <p>
          {
            [
              "The iterator exists. Its body has not started.",
              "Paused at the first yield. The next call resumes here.",
              "Paused at the second yield. The return statement is still ahead.",
              "The final return carries a value with done: true. A for…of loop skips this value.",
              "The iterator is exhausted. Create a new one to start over.",
            ][history.length]
          }
        </p>
      </div>
    </section>
  );
}

const inputs = [0, false, "", null, undefined, 8];
const display = (v: unknown) => JSON.stringify(v) ?? "undefined";
export function Defaults() {
  const [index, set] = useState(0);
  const value = inputs[index];
  return (
    <section className="experiment" aria-label="Fallback values">
      <small>Choose an input</small>
      <div className="lab-actions">
        {inputs.map((v, i) => (
          <button key={i} aria-pressed={index === i} onClick={() => set(i)}>
            {display(v)}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <div className="lab-pair">
          <code>value || 20</code>
          <span>→</span>
          <strong>{display(value || 20)}</strong>
        </div>
        <div className="lab-pair">
          <code>value ?? 20</code>
          <span>→</span>
          <strong>{display(value ?? 20)}</strong>
        </div>
        <p>
          {value == null
            ? "Both operators use the fallback because the value is nullish."
            : value
              ? "Both preserve this truthy value."
              : "This value is falsy but present. Only ?? preserves it."}
        </p>
      </div>
    </section>
  );
}
