import { useState } from "react";
import "./experiments.css";

export function FreshnessExercise() {
  const [urgent, setUrgent] = useState(false);
  const [busy, setBusy] = useState(false);
  const interval = urgent ? 1 : 30;
  const clients = busy ? 30000 : 300;
  return (
    <section className="experiment" aria-label="Design for freshness">
      <div className="lab-head">
        <strong>When would you change the design?</strong>
        <button
          onClick={() => {
            setUrgent(false);
            setBusy(false);
          }}
        >
          Reset
        </button>
      </div>
      <p>
        Imagine one request per active tab per interval. Predict the load before
        changing either requirement.
      </p>
      <div className="lab-actions" role="group" aria-label="Freshness target">
        <button aria-pressed={!urgent} onClick={() => setUrgent(false)}>
          Within 60 s
        </button>
        <button aria-pressed={urgent} onClick={() => setUrgent(true)}>
          Within 2 s
        </button>
      </div>
      <div className="lab-actions" role="group" aria-label="Active tabs">
        <button aria-pressed={!busy} onClick={() => setBusy(false)}>
          300 tabs
        </button>
        <button aria-pressed={busy} onClick={() => setBusy(true)}>
          30,000 tabs
        </button>
      </div>
      <div aria-live="polite" aria-atomic="true">
        <div className="lab-pair">
          <span>
            {clients.toLocaleString("en-US")} tabs ÷ {interval} s
          </span>
          <span>=</span>
          <strong>
            {(clients / interval).toLocaleString("en-US")} requests/s
          </strong>
        </div>
        <p>
          {urgent
            ? busy
              ? "Test server-sent events. One-second polling generates heavy idle traffic. Compare that cost with keeping 30,000 streams open and recovering after a disconnect."
              : "One-second polling might fit a small deployment. Measure end-to-end delay and server capacity before adding a streaming service."
            : busy
              ? "Start by load-testing 30-second polling. Spread requests across the interval to avoid bursts and check how much unchanged data comes back."
              : "Start with 30-second polling. Ten requests per second may be a reasonable cost for a simple implementation."}
        </p>
      </div>
      <small>
        Illustrative average for evenly spaced polls. The interval uses half the
        target to leave time for the network and rendering. Retries and first
        loads are excluded.
      </small>
    </section>
  );
}
