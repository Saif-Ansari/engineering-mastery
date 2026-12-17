import { Link } from "react-router";
import { topics } from "./catalogue";
import { readSetting } from "./progress";

export function Progress() {
  const finished = topics.filter(
    (t) => readSetting("em.read." + t.path) === "yes",
  );
  const entries = topics.flatMap((t) =>
    t.sections.map((s) => {
      const path = t.path + "/" + s.id;
      return {
        path,
        title: s.title,
        topic: t.title,
        note: readSetting("em.note." + path),
        saved: readSetting("em.saved." + path) === "yes",
        rating: readSetting("em.rating." + path),
      };
    }),
  );
  const groups = [
    {
      title: "Saved sections and notes",
      items: entries.filter((e) => e.note || e.saved),
    },
    { title: "Revisit", items: entries.filter((e) => e.rating === "Revisit") },
    {
      title: "Understanding",
      items: entries.filter((e) => e.rating && e.rating !== "Revisit"),
    },
  ];
  return (
    <>
      <h1>Progress</h1>
      <p>
        Stored in this browser. Only topics you mark as read count towards
        completion.
      </p>
      <h2 className="sectionTitle">
        Topics read · {finished.length} of {topics.length}
      </h2>
      {topics.map((t) => {
        const resume = t.sections.find(
          (s) => s.id === readSetting("em.resume." + t.path),
        );
        return (
          <Link key={t.path} className="row" to={t.path}>
            <span>
              {t.title}
              <em>
                {finished.includes(t)
                  ? "Read"
                  : resume
                    ? "Continue · " + resume.title
                    : "Not started"}
              </em>
            </span>
          </Link>
        );
      })}
      {groups.map((g) => (
        <section key={g.title}>
          <h2 className="sectionTitle">{g.title}</h2>
          {g.items.length ? (
            g.items.map((e) => (
              <Link className="row" key={e.path} to={e.path}>
                <span>
                  {e.topic} · {e.title}
                  <em>{e.rating}</em>
                  {e.note && <em className="noteText">{e.note}</em>}
                </span>
              </Link>
            ))
          ) : (
            <p>No sections here yet.</p>
          )}
        </section>
      ))}
    </>
  );
}
