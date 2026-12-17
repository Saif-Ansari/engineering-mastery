import { useState } from "react";
import "./experiments.css";
type Snapshot = { items: Map<string, string>; message: string };
function empty(): Snapshot {
  return { items: new Map(), message: "Choose a task to load it." };
}
export function CacheLab() {
  const [{ items, message }, setCache] = useState(empty);
  function read(id: string) {
    const next = new Map(items);
    const hit = next.delete(id);
    next.set(id, id);
    const oldest = next.keys().next().value;
    const evicted = next.size > 2 ? oldest : undefined;
    if (evicted) next.delete(evicted);
    setCache({
      items: next,
      message:
        (hit ? "Hit" : "Miss") +
        " · " +
        id +
        (evicted ? " displaced " + evicted : ""),
    });
  }
  return (
    <section className="experiment" aria-label="Two-entry cache">
      <div className="lab-head">
        <strong>Two spaces, three tasks</strong>
        <button onClick={() => setCache(empty())}>Reset</button>
      </div>
      <div className="lab-actions">
        {["A", "B", "C"].map((id) => (
          <button key={id} onClick={() => read(id)}>
            Read {id}
          </button>
        ))}
      </div>
      <div role="status" aria-atomic="true">
        <strong>{message}</strong>
        <p>Oldest → newest · {[...items.keys()].join(" → ") || "empty"}</p>
      </div>
    </section>
  );
}
