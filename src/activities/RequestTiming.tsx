import { useState } from "react";
import "./experiments.css";
export function RequestTiming() {
  const [delay, setDelay] = useState(100);
  const [parallel, setParallel] = useState(false);
  const durations = [delay + 50, delay + 100, delay + 30];
  let end = 0;
  const rows = ["Task", "Comments", "Labels"].map((name, i) => {
    const start = parallel ? 0 : end;
    const duration = durations[i];
    end = Math.max(end, start + duration);
    return { name, start, duration };
  });
  const scale = durations.reduce((a, b) => a + b, 0);
  return (
    <section className="experiment" aria-label="Request timeline">
      <div className="lab-head">
        <strong>How long until all three arrive?</strong>
        <button
          onClick={() => {
            setDelay(100);
            setParallel(false);
          }}
        >
          Reset
        </button>
      </div>
      <div className="lab-actions">
        {[20, 100, 300].map((ms) => (
          <button
            key={ms}
            aria-pressed={delay === ms}
            onClick={() => setDelay(ms)}
          >
            {ms} ms round trip
          </button>
        ))}
      </div>
      <div className="lab-actions">
        <button aria-pressed={!parallel} onClick={() => setParallel(false)}>
          One at a time
        </button>
        <button aria-pressed={parallel} onClick={() => setParallel(true)}>
          Together
        </button>
      </div>
      <div role="status" aria-atomic="true">
        {rows.map(({ name, start, duration }) => (
          <div className="job" key={name}>
            <span>{name}</span>
            <div className="timeline">
              <i
                style={{
                  marginInlineStart: (100 * start) / scale + "%",
                  width: (100 * duration) / scale + "%",
                }}
              />
            </div>
            <span>
              {start}–{start + duration} ms
            </span>
          </div>
        ))}
        <strong>Ready in {end} ms</strong>
      </div>
    </section>
  );
}
