import { useState } from "react";
import "./experiments.css";

const children: Record<string, string[]> = {
  Project: ["Build", "Design"],
  Build: ["API", "Tests"],
  API: ["Routes"],
  Design: ["Icons"],
};
function visible(
  open: Set<string>,
  name = "Project",
  depth = 0,
): { name: string; depth: number }[] {
  const next = open.has(name) ? (children[name] ?? []) : [];
  return [
    { name, depth },
    ...next.flatMap((child) => visible(open, child, depth + 1)),
  ];
}
export function VisibleTree() {
  const [open, setOpen] = useState(new Set(["Project", "Build"]));
  const rows = visible(open);
  function toggle(name: string) {
    const next = new Set(open);
    if (next.has(name)) next.delete(name);
    else next.add(name);
    setOpen(next);
  }
  return (
    <section className="experiment" aria-label="Folder explorer">
      <div className="lab-head">
        <strong>What stays visible?</strong>
        <button onClick={() => setOpen(new Set(["Project", "Build"]))}>
          Reset
        </button>
      </div>
      {rows.map(({ name, depth }) => (
        <div
          key={name}
          style={{ paddingInlineStart: depth * 20, marginBlock: 4 }}
        >
          {children[name] ? (
            <button aria-expanded={open.has(name)} onClick={() => toggle(name)}>
              <span aria-hidden="true">{open.has(name) ? "−" : "+"}</span>{" "}
              {name}
            </button>
          ) : (
            <span>{name}</span>
          )}
        </div>
      ))}
      <p role="status">
        Visible rows ({rows.length}) · {rows.map((row) => row.name).join(" → ")}
      </p>
    </section>
  );
}
