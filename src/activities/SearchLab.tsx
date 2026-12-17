import { useState } from "react";
import "./experiments.css";
const values = [2, 5, 9, 14, 18, 23, 30];
export function SearchLab() {
  const [target, setTarget] = useState(18);
  const [[low, high], setBounds] = useState([0, values.length]);
  const mid = Math.floor((low + high) / 2);
  return (
    <section className="experiment" aria-label="Binary search">
      <div className="lab-head">
        <strong>First value at least {target}</strong>
        <button
          onClick={() => {
            setTarget(18);
            setBounds([0, values.length]);
          }}
        >
          Reset
        </button>
      </div>
      <div className="lab-actions">
        {[18, 16, 31].map((n) => (
          <button
            key={n}
            aria-pressed={n === target}
            onClick={() => {
              setTarget(n);
              setBounds([0, values.length]);
            }}
          >
            Find {n}
          </button>
        ))}
      </div>
      <div role="status" aria-atomic="true">
        <p>Still to check · {values.slice(low, high).join(", ") || "none"}</p>
        {low < high ? (
          <p>
            Middle value · {values[mid]}.{" "}
            {values[mid] < target
              ? "Too small. Drop this and everything smaller."
              : "Keep this as a possible answer and look left."}
          </p>
        ) : (
          <strong>
            {low === values.length
              ? "All values are smaller"
              : "First match · " + values[low]}{" "}
            · Insert at index {low}
          </strong>
        )}
      </div>
      <button
        disabled={low === high}
        onClick={() =>
          setBounds(values[mid] < target ? [mid + 1, high] : [low, mid])
        }
      >
        Narrow range
      </button>
    </section>
  );
}
