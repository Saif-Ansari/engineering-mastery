import { roadmap } from "./roadmap";
import { renderToStaticMarkup } from "react-dom/server";
import type { ComponentType } from "react";
import { expect, it } from "vitest";
import { subjects, topics } from "./catalogue";

const files = import.meta.glob<{ default: ComponentType }>([
  "./content/*/*/*.mdx",
  "!./content/*/*/index.mdx",
]);

it("renders each outlined section and catches orphaned pages and missing review modes", async () => {
  const remaining = new Set(Object.keys(files));
  for (const subject of subjects) {
    const orders = subject.items.map((t) => t.order);
    expect(new Set(orders).size).toBe(orders.length);
    for (const topic of subject.items) {
      expect(topic.sections.map((s) => s.id)).toEqual(
        expect.arrayContaining(["mistakes", "recap", "questions"]),
      );
      for (const section of topic.sections) {
        const file =
          topic.path.replace("/library/", "./content/") +
          "/" +
          section.id +
          ".mdx";
        expect(remaining.delete(file), file).toBe(true);
        const { default: Content } = await files[file]();
        expect(renderToStaticMarkup(<Content />).trim(), file).not.toBe("");
      }
    }
  }
  expect([...remaining]).toEqual([]);
}, 15000);

it("matches every published topic to one roadmap position", () => {
  expect(new Set(roadmap.map((s) => s.id)).size).toBe(roadmap.length);
  const titles = roadmap.flatMap((s) => s.topics);
  expect(new Set(titles).size).toBe(titles.length);
  expect(subjects.flatMap((s) => s.items)).toEqual(topics);
  for (const topic of topics) {
    const subject = roadmap.find((s) => s.id === topic.subjectId);
    expect(subject?.name).toBe(topic.subject);
    expect(subject?.topics[topic.order - 1]).toBe(topic.title);
  }
});
