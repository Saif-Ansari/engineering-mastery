import type { ComponentType } from "react";

type Lesson = {
  topic: {
    subject: string;
    order: number;
    title: string;
    summary: string;
    preview?: boolean;
  };
  default: ComponentType;
};

const files = import.meta.glob<Lesson>("./content/*/*.mdx", { eager: true });

export const topics = Object.entries(files)
  .map(([file, lesson]) => {
    const [subjectId, id] = file.slice("./content/".length, -4).split("/");
    return {
      ...lesson.topic,
      subjectId,
      path: "/library/" + subjectId + "/" + id,
      Content: lesson.default,
    };
  })
  .sort((a, b) => a.subject.localeCompare(b.subject) || a.order - b.order);

export const subjects = [...new Set(topics.map((t) => t.subjectId))].map(
  (id) => {
    const items = topics.filter((t) => t.subjectId === id);
    return { id, name: items[0].subject, items, path: "/library/" + id };
  },
);
