import { useState } from "react";
import "./experiments.css";

const keys = [0, 80, 160, 240, 320];
export function Timing() {
  const [wait, setWait] = useState(300);
  const debounce = keys
    .filter((time, i) => i === keys.length - 1 || keys[i + 1] - time > wait)
    .map((t) => t + wait);
  // Leading throttle, with the latest suppressed event delivered at the end of each window.
  const throttle = [keys[0]];
  for (const t of keys.slice(1)) {
    const last = throttle[throttle.length - 1];
    if (t > last) throttle.push(Math.max(last + wait, t));
  }
  return (
    <section className="experiment" aria-label="Compare timing">
      <small>Typing “login” · one letter every 80 ms</small>
      <div className="lab-actions">
        {[50, 150, 300].map((ms) => (
          <button
            key={ms}
            aria-pressed={ms === wait}
            onClick={() => setWait(ms)}
          >
            {ms} ms
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {[
          { name: "Keystrokes", events: keys },
          { name: "Debounce", events: debounce },
          { name: "Throttle", events: throttle },
        ].map(({ name, events }) => (
          <div key={name}>
            <strong>{name}</strong> · {events.join(", ")} ms
            <div className="ticks" aria-hidden="true">
              {events.map((ms) => (
                <i key={ms} style={{ left: (ms / 700) * 100 + "%" }} />
              ))}
            </div>
          </div>
        ))}
        <p>
          Debounce sends {debounce.length}{" "}
          {debounce.length === 1 ? "request" : "requests"}. Throttle sends{" "}
          {throttle.length}. The last key arrives at 320 ms.
        </p>
      </div>
    </section>
  );
}

export function Memo() {
  const [mode, set] = useState("unchanged");
  const tasks = ["A"];
  const cached = tasks.length;
  const next = mode === "copy" ? [...tasks, "B"] : tasks;
  if (mode === "mutate") next.push("B");
  const hit = Object.is(tasks, next);
  return (
    <section className="experiment" aria-label="Memoized task count">
      <small>Cached count · 1</small>
      <div className="lab-actions">
        {["unchanged", "mutate", "copy"].map((key, i) => (
          <button
            key={key}
            aria-pressed={mode === key}
            onClick={() => set(key)}
          >
            {["Reset", "Push into array", "Create new array"][i]}
          </button>
        ))}
      </div>
      <pre>
        <code>
          {
            [
              "const next = tasks;",
              'tasks.push("B");\nconst next = tasks;',
              'const next = [...tasks, "B"];',
            ][["unchanged", "mutate", "copy"].indexOf(mode)]
          }
        </code>
      </pre>
      <div aria-live="polite">
        <div className="lab-pair">
          Actual length<span>→</span>
          <strong>{next.length}</strong>
        </div>
        <div className="lab-pair">
          Selector result<span>→</span>
          <strong>{hit ? cached : next.length}</strong>
        </div>
        <p>
          {mode === "mutate"
            ? "Stale result. The array changed in place, so the identity check missed the edit."
            : hit
              ? "Same input. Reuse the cached result."
              : "New reference. Recalculate the count."}
        </p>
      </div>
    </section>
  );
}
