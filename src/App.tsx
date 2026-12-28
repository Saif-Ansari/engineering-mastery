import { Blogs } from "./Blogs";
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

function SubjectList({ items = curriculum }: { items?: typeof curriculum }) {
  return items.map((s) => {
    const published = s.items.length > 0;
    const content = (
      <>
        <span aria-hidden="true" className="badge">
          {s.badge}
        </span>
        <span>
          {s.name}
          <em>
            {published
              ? `${s.items.length} of ${s.total} topics published`
              : `Planned · ${s.total} topics`}
          </em>
        </span>
      </>
    );
    return (
      <Link
        className={published ? "row" : "row planned"}
        key={s.id}
        to={s.path}
      >
        {content}
        <ChevronRight />
      </Link>
    );
  });
}

function Subject({ subject: s }: { subject: (typeof curriculum)[number] }) {
  return (
    <>
      <Link className="back" to="/library">
        <ArrowLeft /> Library
      </Link>
      <h1>{s.name}</h1>
      <h2 className="sectionTitle">Topics</h2>
      {s.items.length < s.total && (
        <p className="coverage">
          {s.items.length} of {s.total} topics published.
        </p>
      )}
      {s.outline.map((title, index) => {
        const topic = s.items.find((t) => t.order === index + 1);
        return topic ? (
          <TopicList key={title} items={[topic]} />
        ) : (
          <div className="row planned" key={title}>
            <span className="badge">{String(index + 1).padStart(2, "0")}</span>
            <span>
              {title}
              <em>Planned</em>
            </span>
          </div>
        );
      })}
    </>
  );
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

function Library() {
  const [query, setQuery] = useState("");
  const search = query.trim().toLowerCase();
  const matchingSubjects = curriculum.filter((s) =>
    [
      s.name,
      ...s.outline.filter((_, i) => !s.items.some((t) => t.order === i + 1)),
    ]
      .join(" ")
      .toLowerCase()
      .includes(search),
  );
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
      {matchingSubjects.length > 0 && (
        <>
          <h2 className="sectionTitle">Subjects</h2>
          {!search && (
            <p className="coverage">
              {topics.length} of{" "}
              {curriculum.reduce((count, s) => count + s.total, 0)} topics
              published across {subjects.length} of {curriculum.length}{" "}
              subjects.
            </p>
          )}
          <SubjectList items={matchingSubjects} />
        </>
      )}
      {search && results.length > 0 && (
        <>
          <h2 className="sectionTitle">Matching topics</h2>
          <TopicList items={results} />
        </>
      )}
      {!matchingSubjects.length && !results.length && (
        <p role="status">
          No matching subjects or topics.{" "}
          <button onClick={() => setQuery("")}>Clear search</button>
        </p>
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
          <NavLink to="/blogs">Blogs</NavLink>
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
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/progress" element={<Progress />} />
          {curriculum.map((s) => (
            <Route
              key={s.path}
              path={s.path}
              element={<Subject subject={s} />}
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
