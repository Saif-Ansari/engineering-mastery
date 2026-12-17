import { useState } from "react";
import "./experiments.css";

export function Retainers() {
  const [listener, listen] = useState(true);
  const [cache, store] = useState(true);
  const retained = listener || cache;
  return (
    <section className="experiment" aria-label="Retaining paths">
      <div className="lab-head">
        <small>Panel closed · two possible paths</small>
        <button
          onClick={() => {
            listen(true);
            store(true);
          }}
        >
          Reset
        </button>
      </div>
      <div className="lab-actions">
        <button onClick={() => listen(!listener)}>
          {listener ? "Remove listener" : "Restore listener"}
        </button>
        <button onClick={() => store(!cache)}>
          {cache ? "Clear cache" : "Restore cache"}
        </button>
      </div>
      <div aria-live="polite">
        <div className="lab-pair">
          Window <span>→</span>
          {listener ? "resize handler → panel" : "listener removed"}
        </div>
        <div className="lab-pair">
          App store <span>→</span>
          {cache ? "cache entry → panel" : "entry removed"}
        </div>
        <p>
          <strong>
            {retained ? "Still reachable" : "Eligible for collection"}
          </strong>
        </p>
        {retained
          ? "Follow each remaining path from a live root. Removing the DOM element alone cannot free this panel."
          : "No path remains in this model. Only the engine decides when memory is reclaimed."}
      </div>
    </section>
  );
}

const initial = {
  keys: ["A", "B", "C"],
  message: "Try A, then D. Predict which entry leaves.",
};
export function Cache() {
  const [state, set] = useState(initial);
  function access(key: string) {
    const hit = state.keys.includes(key);
    const keys = [...state.keys.filter((k) => k !== key), key].slice(-3);
    set({
      keys,
      message: hit
        ? "Hit · " + key + " is now most recent."
        : "Miss · loaded " + key + " and evicted " + state.keys[0] + ".",
    });
  }
  return (
    <section className="experiment" aria-label="LRU cache">
      <div className="lab-head">
        <small>Three cache slots</small>
        <button onClick={() => set(initial)}>Reset</button>
      </div>
      <div className="lab-actions">
        {["A", "B", "C", "D", "E"].map((key) => (
          <button key={key} onClick={() => access(key)}>
            Read {key}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <small>Least to most recent</small>
        <p>
          <strong>{state.keys.join(" → ")}</strong>
        </p>
        {state.message}
      </div>
    </section>
  );
}
