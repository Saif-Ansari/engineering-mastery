import { useState } from "react";
import "./experiments.css";

const durations = [400, 200, 300, 100, 200, 200];

export function Pool() {
  const [limit, setLimit] = useState(2);
  const lanes = Array<number>(limit).fill(0);
  const jobs = durations.map((duration) => {
    const lane = lanes.indexOf(Math.min(...lanes));
    const start = lanes[lane];
    lanes[lane] += duration;
    return { start, duration, lane };
  });
  const scale = durations.reduce((a, b) => a + b);
  return (
    <section className="experiment" aria-label="Upload schedule">
      <small>Six uploads · simulated time</small>
      <div className="lab-actions">
        {[1, 2, 3, 6].map((v) => (
          <button
            key={v}
            aria-pressed={limit === v}
            onClick={() => setLimit(v)}
          >
            {v} at once
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {jobs.map(({ start, duration, lane }, i) => (
          <div key={i} className="job">
            <span>
              File {i + 1} · worker {lane + 1}
            </span>
            <div className="timeline">
              <i
                style={{
                  marginLeft: (start / scale) * 100 + "%",
                  width: (duration / scale) * 100 + "%",
                }}
              />
            </div>
            <span>
              {start}–{start + duration} ms
            </span>
          </div>
        ))}
        <p>
          Total time: <strong>{Math.max(...lanes)} ms</strong>
        </p>
      </div>
      <p>
        Each available worker takes the next file. Durations stay fixed here.
        Real uploads compete for bandwidth, so adding workers can also slow each
        upload down.
      </p>
    </section>
  );
}

export function SearchRace() {
  const [guard, setGuard] = useState(false);
  const [late, setLate] = useState(false);
  const stale = late && !guard;
  return (
    <section className="experiment" aria-label="Search race">
      <small>Current query · login</small>
      <div className="lab-actions">
        <button aria-pressed={guard} onClick={() => setGuard(!guard)}>
          Ignore stale responses
        </button>
        <button onClick={() => setLate(!late)}>
          {late ? "Replay" : "Deliver older response"}
        </button>
      </div>
      <div aria-live="polite">
        <div className="lab-pair">
          <code>#1 · lo</code>
          <span>→</span>
          {late ? "Arrived last" : "Pending"}
        </div>
        <div className="lab-pair">
          <code>#2 · login</code>
          <span>→</span>Arrived first
        </div>
        <p>
          Showing results for <strong>{stale ? "lo" : "login"}</strong>
        </p>
        {late &&
          (guard
            ? "The older response is ignored because its ID is below 2."
            : "The stale response overwrote the current results. Enable the guard to compare.")}
      </div>
    </section>
  );
}
