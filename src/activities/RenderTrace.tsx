import { useState } from "react";
import "./experiments.css";

const stages = [
  [
    "Ready",
    "The page shows all three tasks. Click the filter to request an update.",
  ],
  [
    "Queue the update",
    "The handler asks for the open tasks. React still has the previous screen.",
  ],
  [
    "Prepare the list",
    "React works out which rows to keep. You can still abandon this draft.",
  ],
  [
    "Finish the render",
    "React has marked one row for removal and the count for an update. The live page is unchanged.",
  ],
  [
    "Commit",
    "React applies the changes to the page. The browser can now paint the updated list.",
  ],
];
export function RenderTrace() {
  const [step, setStep] = useState(0);
  const [discarded, setDiscarded] = useState(false);
  function restart(discard = false) {
    setStep(0);
    setDiscarded(discard);
  }
  return (
    <section className="experiment" aria-label="Render and commit model">
      <div className="lab-head">
        <strong>Filter three tasks</strong>
        <button onClick={() => restart()}>Reset</button>
      </div>
      <div role="status" aria-atomic="true">
        <div className="lab-pair">
          <span>Live page</span>→
          <strong>{step === 4 ? "2 · Open" : "3 · All"}</strong>
        </div>
        <div className="lab-pair">
          <span>Draft</span>→
          <strong>
            {step === 2 ? "Filtering…" : step === 3 ? "2 · Open" : "None"}
          </strong>
        </div>
        <p>
          <strong>{discarded ? "Draft discarded" : stages[step][0]}</strong>
        </p>
        <p>
          {discarded
            ? "The original three rows are still on the page. No DOM change was needed."
            : stages[step][1]}
        </p>
      </div>
      <div className="lab-actions">
        <button
          onClick={() => {
            if (step === 4) restart();
            else {
              setDiscarded(false);
              setStep(step + 1);
            }
          }}
        >
          {
            [
              "Show open tasks",
              "Start render",
              "Finish render",
              "Commit",
              "Replay",
            ][step]
          }
        </button>
        <button
          disabled={step !== 2 && step !== 3}
          onClick={() => restart(true)}
        >
          Discard draft
        </button>
      </div>
    </section>
  );
}
