import { useState } from "react";

const drafts = ["Review mobile checkout", "Review guest checkout"];
const initial = {
  title: "Review checkout",
  version: 7,
  attempted: [] as number[],
  message: "Both drafts started at version 7.",
};

export function SaveRace() {
  const [check, setCheck] = useState(true);
  const [state, setState] = useState(initial);
  function save(i: number) {
    setState((current) => {
      if (current.attempted.includes(i)) return current;
      const attempted = [...current.attempted, i];
      if (check && current.version !== 7)
        return {
          ...current,
          attempted,
          message:
            "Conflict. The draft expected version 7. Keep it for comparison.",
        };
      return {
        title: drafts[i],
        version: current.version + 1,
        attempted,
        message:
          current.version === 7
            ? "First draft saved."
            : "Second save replaced the first title.",
      };
    });
  }
  return (
    <section className="experiment" aria-label="Two editors saving">
      <div className="lab-head">
        <button
          type="button"
          aria-pressed={check}
          onClick={() => {
            setCheck(!check);
            setState(initial);
          }}
        >
          Version check {check ? "on" : "off"}
        </button>
        <button type="button" onClick={() => setState(initial)}>
          Reset
        </button>
      </div>
      <p>Changing the check starts a fresh round.</p>
      {drafts.map((draft, i) => (
        <div className="lab-actions" key={draft}>
          <button
            type="button"
            disabled={state.attempted.includes(i)}
            onClick={() => save(i)}
          >
            Save {i === 0 ? "A" : "B"}
          </button>
          <span>{draft}</span>
        </div>
      ))}
      <div role="status" aria-atomic="true">
        <strong>
          Stored v{state.version} · {state.title}
        </strong>
        <div>{state.message}</div>
      </div>
    </section>
  );
}
