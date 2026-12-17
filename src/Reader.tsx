import { Suspense, useLayoutEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router";
import {
  ArrowLeft,
  ArrowRight,
  List,
  Bookmark,
  NotebookPen,
} from "lucide-react";
import { topics, type Topic } from "./catalogue";
import { usePreference } from "./progress";
import "./reader.css";

export function Reader({ topic }: { topic: Topic }) {
  const { section } = useParams();
  const { path, sections } = topic;
  const resume = usePreference("em.resume." + path);
  const read = usePreference("em.read." + path);
  const size = usePreference("em.size");
  const [outline, setOutline] = useState(() => window.innerWidth >= 1000);
  const [mode, setMode] = useState("Learn");
  const index = sections.findIndex((s) => s.id === section);
  const next = topics
    .filter((t) => t.subjectId === topic.subjectId)
    .find((t) => t.order > topic.order);
  const { update } = resume;
  useLayoutEffect(() => {
    if (index < 0 || !section) return;
    update(section);
    setMode("Learn");
    if (window.innerWidth < 1000) setOutline(false);
    document.documentElement.scrollTop = 0;
  }, [index, section, update]);
  if (!section)
    return (
      <Navigate
        replace
        to={
          path +
          "/" +
          (sections.find((s) => s.id === resume.value)?.id ?? sections[0].id)
        }
      />
    );
  if (index < 0)
    return <Link to={path}>Unknown section · Return to {topic.title}</Link>;
  const current = sections[index];
  const visible =
    mode === "Learn"
      ? [current]
      : sections.filter((s) =>
          mode === "Revise"
            ? ["mistakes", "recap"].includes(s.id)
            : s.id === "questions",
        );
  return (
    <div className={"reader " + (outline ? "expanded" : "focused")}>
      <aside hidden={!outline} id="outline">
        <Link className="back" to={"/library/" + topic.subjectId}>
          <ArrowLeft />
          {topic.subject}
        </Link>
        <h2>{topic.title}</h2>
        {sections.map((s, j) => (
          <Link
            key={s.id}
            aria-current={s.id === section ? "location" : undefined}
            to={path + "/" + s.id}
            onClick={() => {
              setMode("Learn");
              if (window.innerWidth < 1000) setOutline(false);
            }}
          >
            <span>{String(j + 1).padStart(2, "0")}</span>
            {s.title}
          </Link>
        ))}
      </aside>
      <article className={size.value === "large" ? "large" : ""}>
        <div className="tools">
          <button
            aria-controls="outline"
            aria-expanded={outline}
            onClick={() => {
              setOutline(!outline);
              if (!outline && window.innerWidth < 1000)
                document.documentElement.scrollTop = 0;
            }}
          >
            <List />
            Sections
          </button>
          <Link to={"/library/" + topic.subjectId}>{topic.subject}</Link>
          <button
            aria-label="Larger text"
            aria-pressed={size.value === "large"}
            onClick={() =>
              size.update(size.value === "large" ? "normal" : "large")
            }
          >
            Aa
          </button>
        </div>
        <h1>{topic.title}</h1>
        <div className="tools modes">
          {["Learn", "Revise", "Interview"].map((m) => (
            <button
              key={m}
              aria-pressed={mode === m}
              onClick={() => setMode(m)}
            >
              {m}
            </button>
          ))}
        </div>
        {(resume.failed || read.failed || size.failed) && (
          <p role="status">Saving is unavailable on this device.</p>
        )}
        {visible.map((s) => (
          <section key={s.id}>
            <small>
              {mode === "Learn"
                ? "Section " + (index + 1) + " of " + sections.length
                : "Topic review"}
            </small>
            <h2>{s.title}</h2>
            <Suspense fallback={<p>Loading section…</p>}>
              <s.Content />
            </Suspense>
            <Reflection id={path + "/" + s.id} />
          </section>
        ))}
        <div className="tools end">
          {mode !== "Learn" ? (
            <button onClick={() => setMode("Learn")}>← Back to reading</button>
          ) : (
            <>
              {index > 0 && (
                <Link to={path + "/" + sections[index - 1].id}>
                  <ArrowLeft /> Previous
                </Link>
              )}
              {index + 1 < sections.length ? (
                <Link to={path + "/" + sections[index + 1].id}>
                  Next section <ArrowRight />
                </Link>
              ) : next ? (
                <Link to={next.path}>
                  Next topic · {next.title} <ArrowRight />
                </Link>
              ) : (
                <Link to={"/library/" + topic.subjectId}>All topics</Link>
              )}
            </>
          )}
        </div>
        <details>
          <summary>Topic references</summary>
          {topic.references.map((r) => (
            <a href={r.url} key={r.url}>
              {r.title}
            </a>
          ))}
        </details>
        <button
          aria-pressed={read.value === "yes"}
          onClick={() => read.update(read.value === "yes" ? "no" : "yes")}
        >
          {read.value === "yes" ? "✓ Topic read · Undo" : "Mark topic as read"}
        </button>
      </article>
    </div>
  );
}

function Reflection({ id }: { id: string }) {
  const rating = usePreference("em.rating." + id);
  const note = usePreference("em.note." + id);
  const saved = usePreference("em.saved." + id);
  const [editing, setEditing] = useState(false);
  return (
    <div className="reflection">
      <div className="tools">
        <button
          aria-pressed={saved.value === "yes"}
          onClick={() => saved.update(saved.value === "yes" ? "no" : "yes")}
        >
          <Bookmark />
          {saved.value === "yes" ? "Saved" : "Save section"}
        </button>
        <button aria-expanded={editing} onClick={() => setEditing(!editing)}>
          <NotebookPen />
          {note.value ? "My note" : "Add note"}
        </button>
      </div>
      {editing && (
        <textarea
          aria-label="Section note"
          placeholder="Notes are saved in this browser"
          rows={3}
          value={note.value ?? ""}
          onChange={(e) => note.update(e.target.value)}
        />
      )}
      <div className="tools">
        <span>Understanding</span>
        {["Revisit", "Understood", "Can explain"].map((r) => (
          <button
            key={r}
            aria-pressed={rating.value === r}
            onClick={() => rating.update(rating.value === r ? "" : r)}
          >
            {r}
          </button>
        ))}
      </div>
      {(rating.failed || note.failed || saved.failed) && (
        <p role="status">Changes could not be saved.</p>
      )}
    </div>
  );
}
