import { useState } from "react";
import "./experiments.css";

const jobs = [
  { name: "Task", needs: [] },
  { name: "Profile", needs: [] },
  { name: "Comments", needs: ["Task"] },
  { name: "Summary", needs: ["Comments", "Profile"] },
];
type Outcome = "Done" | "Failed";
function statusOf(name: string, results: Record<string, Outcome>): string {
  if (results[name]) return results[name];
  const parents = jobs
    .find((job) => job.name === name)!
    .needs.map((id) => statusOf(id, results));
  if (parents.some((p) => p === "Failed" || p === "Blocked")) return "Blocked";
  return parents.every((p) => p === "Done") ? "Ready" : "Waiting";
}
export function DependencyLab() {
  const [results, setResults] = useState<Record<string, Outcome>>({});
  const rows = jobs.map((job) => ({
    ...job,
    status: statusOf(job.name, results),
  }));
  const ready = rows.filter((row) => row.status === "Ready");
  return (
    <section className="experiment" aria-label="Dependency explorer">
      <div className="lab-head">
        <strong>What can run next?</strong>
        <button onClick={() => setResults({})}>Reset</button>
      </div>
      <p>
        Choose a ready job to finish. Try failing Task while Profile is still
        available.
      </p>
      <div role="status" aria-atomic="true">
        {rows.map((row) => (
          <div className="lab-pair" key={row.name}>
            <strong>{row.name}</strong>→<span>{row.status}</span>
          </div>
        ))}
        {!ready.length && (
          <p>
            {rows.every((row) => row.status === "Done")
              ? "All four jobs finished."
              : "No more jobs can start. Reset to try another path."}
          </p>
        )}
      </div>
      <div className="lab-actions">
        {ready.map((row) => (
          <button
            key={row.name}
            onClick={() => setResults({ ...results, [row.name]: "Done" })}
          >
            Finish {row.name}
          </button>
        ))}
        {!results.Task && (
          <button onClick={() => setResults({ ...results, Task: "Failed" })}>
            Fail Task
          </button>
        )}
      </div>
    </section>
  );
}
