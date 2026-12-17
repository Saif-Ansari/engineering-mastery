import { createContext, useContext, useState } from "react";
import "./experiments.css";

const Project = createContext("No project");
function ProjectLabel({ where }: { where: string }) {
  const name = useContext(Project);
  return (
    <p>
      {where} · <strong>{name}</strong>
    </p>
  );
}
export function ContextLab() {
  const [project, setProject] = useState("Shop");
  const [override, setOverride] = useState(true);
  return (
    <section className="experiment" aria-label="Context providers">
      <div className="lab-head">
        <strong>Which name will each part read?</strong>
        <button
          onClick={() => {
            setProject("Shop");
            setOverride(true);
          }}
        >
          Reset
        </button>
      </div>
      <div className="lab-actions">
        <button
          onClick={() =>
            setProject((old) => (old === "Shop" ? "Travel" : "Shop"))
          }
        >
          Switch project
        </button>
        <button aria-pressed={override} onClick={() => setOverride(!override)}>
          Override preview
        </button>
      </div>
      <div role="status" aria-atomic="true">
        <ProjectLabel where="Outside" />
        <Project value={project}>
          <ProjectLabel where="Board" />
          {override ? (
            <Project value="Demo">
              <ProjectLabel where="Preview" />
            </Project>
          ) : (
            <ProjectLabel where="Preview" />
          )}
        </Project>
      </div>
    </section>
  );
}
