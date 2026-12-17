import { roadmap } from "./roadmap";
import { lazy, type ComponentType } from "react";

type Lesson = {
  references: { title: string; url: string }[];
  outline: { id: string; title: string }[];
  topic: { subject: string; order: number; title: string; summary: string };
};
type Part = { default: ComponentType };
const files = import.meta.glob<Lesson>("./content/*/*/index.mdx", {
  eager: true,
});
const parts = import.meta.glob<Part>([
  "./content/*/*/*.mdx",
  "!./content/*/*/index.mdx",
]);
const subjectOrder = roadmap.map((subject) => subject.id);
function rank(id: string) {
  const index = subjectOrder.indexOf(id);
  return index < 0 ? subjectOrder.length : index;
}

export const topics = Object.entries(files)
  .map(([file, lesson]) => {
    const dir = file.slice(0, -"index.mdx".length);
    const [, , subjectId, id] = dir.split("/");
    const sections = lesson.outline.map((section) => {
      const load = parts[dir + section.id + ".mdx"];
      if (!load) throw Error("Missing section " + dir + section.id);
      return { ...section, Content: lazy(load) };
    });
    if (
      !sections.length ||
      new Set(sections.map((s) => s.id)).size !== sections.length
    )
      throw Error("Empty or duplicate section in " + dir);
    return {
      ...lesson.topic,
      references: lesson.references,
      subjectId,
      path: "/library/" + subjectId + "/" + id,
      sections,
    };
  })
  .sort(
    (a, b) =>
      rank(a.subjectId) - rank(b.subjectId) ||
      a.subject.localeCompare(b.subject) ||
      a.order - b.order,
  );
export type Topic = (typeof topics)[number];
export const curriculum = roadmap.map(({ id, name, topics: outline }) => {
  const items = topics.filter((t) => t.subjectId === id);
  const planned = outline.flatMap((title, index) =>
    items.some((t) => t.order === index + 1)
      ? []
      : [{ title, order: index + 1 }],
  );
  return {
    id,
    name,
    items,
    planned,
    total: outline.length,
    path: "/library/" + id,
  };
});
export const subjects = curriculum.filter((s) => s.items.length > 0);
