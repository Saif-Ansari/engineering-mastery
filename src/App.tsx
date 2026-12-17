import { Progress } from "./Progress";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  Layers,
  Moon,
  Search,
  Sun,
} from "lucide-react";
import { Link, NavLink, Route, Routes, useLocation } from "react-router";
import { curriculum, subjects, topics } from "./catalogue";

import { usePreference, readSetting } from "./progress";
import { Reader } from "./Reader";

function Orbit() {
  return (
    <svg className="orbit" viewBox="0 0 240 240" aria-hidden="true">
      {Array.from({ length: 20 }, (_, i) => (
        <ellipse
          key={i}
          cx="120"
          cy="120"
          rx="108"
          ry="47"
          transform={"rotate(" + i * 9 + " 120 120)"}
        />
      ))}
      <circle cx="120" cy="120" r="8" fill="currentColor" />
    </svg>
  );
}

function Home({ last }: { last: string | null }) {
  const recent = topics.find(
    (t) =>
      t.path === last || t.sections.some((s) => t.path + "/" + s.id === last),
  );
  const topic = recent ?? topics[0];
  return (
    <>
      <section className="hero">
        <div>
          <small>
            {recent ? "Recently opened" : "Start here"} · {topic.subject}
          </small>
          <h1>{topic.title}</h1>
          <p>{topic.summary}</p>
          <Link className="primary" to={recent && last ? last : topic.path}>
            {recent ? "Continue reading" : "Start reading"} <ArrowRight />
          </Link>
        </div>
        <Orbit />
      </section>
      <div className="sectionTitle">
        <h2>Explore subjects</h2>
        <Link to="/library">
          Library <ArrowRight />
        </Link>
      </div>
      <SubjectList />
    </>
  );
}

function SubjectList() {
  return subjects.map((s) => (
    <Link className="row" key={s.id} to={s.path}>
      <span className="badge">
        {s.id === "javascript"
          ? "JS"
          : s.id === "frontend-system-design"
            ? "SD"
            : s.name.slice(0, 2)}
      </span>
      <span>
        {s.name}
        <em>
          {s.items.length} of {s.total} topics published
        </em>
      </span>
      <ChevronRight />
    </Link>
  ));
}

function TopicList({ items }: { items: typeof topics }) {
  return items.map((t) => (
    <Link className="row" key={t.path} to={t.path}>
      <span className="badge">{String(t.order).padStart(2, "0")}</span>
      <span>
        {t.title}
        <em>
          {t.subject} · {t.sections.length} sections{" "}
          {readSetting("em.read." + t.path) === "yes" && " · Read"}
        </em>
      </span>
      <ChevronRight />
    </Link>
  ));
}

function PlannedTopics({
  label,
  entries,
}: {
  label: string;
  entries: (typeof curriculum)[number]["planned"];
}) {
  if (!entries.length) return null;
  return (
    <details className="planned">
      <summary>
        {label} <span>· {entries.length} planned</span>
      </summary>
      <ol>
        {entries.map((entry) => (
          <li key={entry.order} value={entry.order}>
            {entry.title}
          </li>
        ))}
      </ol>
    </details>
  );
}

function Library() {
  const [query, setQuery] = useState("");
  const search = query.trim().toLowerCase();
  const upcoming = curriculum.flatMap((s) => {
    if (!search && s.items.length) return [];
    const entries = s.planned.filter((t) =>
      (s.name + " " + t.title).toLowerCase().includes(search),
    );
    return entries.length
      ? [<PlannedTopics key={s.id} label={s.name} entries={entries} />]
      : [];
  });
  const results = topics.filter((t) =>
    [t.title, t.subject, t.summary].join(" ").toLowerCase().includes(search),
  );
  return (
    <>
      <h1>Library</h1>
      <label className="search">
        <Search />
        <input
          type="search"
          aria-label="Search topics"
          placeholder="Search subjects and topics"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </label>
      {(!search || results.length > 0) && (
        <h2 className="sectionTitle">
          {search ? "Matching topics" : "Subjects"}
        </h2>
      )}
      {!search && (
        <p className="coverage">
          {topics.length} of{" "}
          {curriculum.reduce((count, s) => count + s.total, 0)} topics published
          across {subjects.length} of {curriculum.length} subjects.
        </p>
      )}
      {!search ? (
        <SubjectList />
      ) : results.length ? (
        <TopicList items={results} />
      ) : !upcoming.length ? (
        <p role="status">
          No matching topics.{" "}
          <button onClick={() => setQuery("")}>Clear search</button>
        </p>
      ) : null}
      {upcoming.length > 0 && (
        <section>
          <h2 className="sectionTitle">
            {search ? "Planned matches" : "Planned subjects"}
          </h2>
          {upcoming}
        </section>
      )}
    </>
  );
}

export function App() {
  const theme = usePreference("em.v1.theme");
  const last = usePreference("em.v1.lastTopic");
  const paper = theme.value === "paper";
  const { pathname } = useLocation();
  const current = topics.find(
    (t) =>
      pathname.startsWith(t.path + "/") &&
      t.sections.some((s) => pathname === t.path + "/" + s.id),
  );
  const { update } = last;
  useEffect(() => {
    document.documentElement.dataset.theme = paper ? "paper" : "studio";
  }, [paper]);
  useEffect(() => {
    if (current && pathname !== last.value) update(pathname);
  }, [current, pathname, last.value, update]);

  return (
    <>
      <header>
        <div className="bar">
          <Link className="brand" to="/">
            <Layers />
            Engineering Mastery
          </Link>
          <button
            onClick={() => theme.update(paper ? "studio" : "paper")}
            aria-label={paper ? "Switch to Studio" : "Switch to Paper"}
          >
            {paper ? <Moon /> : <Sun />}
            {paper ? "Studio" : "Paper"}
          </button>
        </div>
        <nav aria-label="Primary">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/library">Library</NavLink>
          <NavLink to="/progress">Progress</NavLink>
        </nav>
      </header>
      <main className={current ? "wide" : undefined}>
        {(theme.failed || last.failed) && (
          <p role="status">Changes are available for this session only.</p>
        )}
        <Routes>
          <Route path="/" element={<Home last={last.value} />} />
          <Route path="/library" element={<Library />} />
          <Route path="/progress" element={<Progress />} />
          {subjects.map((s) => (
            <Route
              key={s.path}
              path={s.path}
              element={
                <>
                  <Link className="back" to="/library">
                    <ArrowLeft /> Library
                  </Link>
                  <h1>{s.name}</h1>
                  <h2 className="sectionTitle">Topics</h2>
                  <TopicList items={s.items} />
                  <PlannedTopics label="Upcoming topics" entries={s.planned} />
                </>
              }
            />
          ))}
          {topics.map((t) => (
            <Route
              key={t.path}
              path={t.path + "/:section?"}
              element={<Reader key={t.path} topic={t} />}
            />
          ))}
          <Route
            path="*"
            element={
              <>
                <h1>Page not found</h1>
                <Link to="/library">Browse the library</Link>
              </>
            }
          />
        </Routes>
      </main>
    </>
  );
}
