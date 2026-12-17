import { useState } from "react";
import "./experiments.css";

export function ImageTiming() {
  const [early, setEarly] = useState(false);
  const [small, setSmall] = useState(false);
  const [busy, setBusy] = useState(true);
  const start = early ? 600 : 2500;
  const finish = start + (small ? 200 : 400);
  const paint = Math.max(finish, busy ? 4000 : 0);
  const rows: [string, number, number][] = [
    ["First byte", 0, 600],
    ["Wait for image", 600, start],
    ["Download", start, finish],
    ["Wait to show", finish, paint],
  ];
  return (
    <section className="experiment" aria-label="Image timing model">
      <div className="lab-head">
        <strong>Where did four seconds go?</strong>
        <button
          onClick={() => {
            setEarly(false);
            setSmall(false);
            setBusy(true);
          }}
        >
          Reset
        </button>
      </div>
      <div className="lab-actions">
        <button aria-pressed={small} onClick={() => setSmall(!small)}>
          Smaller image
        </button>
        <button aria-pressed={early} onClick={() => setEarly(!early)}>
          Discover in HTML
        </button>
        <button aria-pressed={!busy} onClick={() => setBusy(!busy)}>
          Remove display delay
        </button>
      </div>
      <div role="status" aria-atomic="true">
        {rows.map(([name, a, b]) => (
          <div key={name} className="job">
            <span>{name}</span>
            <div className="timeline">
              <i
                style={{
                  marginInlineStart: a / 40 + "%",
                  width: (b - a) / 40 + "%",
                }}
              />
            </div>
            <span>{b - a} ms</span>
          </div>
        ))}
        <strong>Image visible at {(paint / 1000).toFixed(1)} s</strong>
        <p>
          {busy
            ? "The page hides the image until 4 seconds, even when it finishes downloading earlier."
            : "The page can show the image as soon as it arrives in this model."}
        </p>
      </div>
    </section>
  );
}
