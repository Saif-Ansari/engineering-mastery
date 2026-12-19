import {
  fireEvent,
  cleanup,
  render,
  screen,
  within,
} from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, expect, it } from "vitest";
import { curriculum } from "./catalogue";
import { App } from "./App";

afterEach(() => {
  cleanup();
  localStorage.clear();
});

it.each([
  ["/", "Values, Types and References"],
  ["/library", "Library"],
  ["/library/javascript", "JavaScript"],
  ["/library/react", "React"],
  ["/library/react/how-react-renders", "How React Renders"],
  ["/library/javascript/event-loop", "The Event Loop"],
  ["/library/frontend-system-design", "Frontend System Design"],
  ["/library/frontend-system-design/design-round", "How to Run a Design Round"],
  ["/progress", "Progress"],
  ["/missing", "Page not found"],
])("renders %s", (path, name) => {
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
  expect(screen.getByRole("heading", { level: 1, name })).toBeDefined();
});

it("orders foundational topics before the event loop", () => {
  render(
    <MemoryRouter initialEntries={["/library/javascript"]}>
      <App />
    </MemoryRouter>,
  );
  const links = screen
    .getAllByRole("link")
    .filter((link) => link.classList.contains("row"));
  expect(
    links.map((link) => link.getAttribute("href")?.split("/").pop()),
  ).toEqual([
    "values-and-references",
    "scope-and-closures",
    "this-and-functions",
    "prototypes-and-classes",
    "event-loop",
    "promises-and-async-await",
    "async-patterns",
    "memory",
    "useful-patterns",
    "modules-and-iteration",
  ]);
});

it("steps through the trace, replays and keeps review separate from completion", async () => {
  const path = "/library/javascript/event-loop";
  render(
    <MemoryRouter initialEntries={[path + "/worked-example"]}>
      <App />
    </MemoryRouter>,
  );
  const next = await screen.findByRole("button", { name: "Next step" });
  for (let i = 0; i < 10; i++) fireEvent.click(next);
  expect(
    screen.getByText("1 5 7 3 6 4 2", { selector: "strong" }),
  ).toBeDefined();
  fireEvent.click(screen.getByText("Replay"));
  expect(screen.getByText("0/10")).toBeDefined();
  fireEvent.click(screen.getByText("Revisit"));
  expect(localStorage.getItem("em.rating." + path + "/worked-example")).toBe(
    "Revisit",
  );
  expect(localStorage.getItem("em.read." + path)).toBeNull();
  fireEvent.click(screen.getByText("Mark topic as read"));
  fireEvent.click(screen.getByText(/Topic read · Undo/));
  expect(localStorage.getItem("em.read." + path)).toBe("no");
});

it("lets readers explore design constraints without completing the topic", async () => {
  const path = "/library/frontend-system-design/design-round";
  render(
    <MemoryRouter initialEntries={[path + "/trade-offs"]}>
      <App />
    </MemoryRouter>,
  );
  expect(await screen.findByText("10 requests/s")).toBeDefined();
  fireEvent.click(screen.getByText("Within 2 s"));
  expect(screen.getByText("300 requests/s")).toBeDefined();
  fireEvent.click(screen.getByText("30,000 tabs"));
  expect(screen.getByText("30,000 requests/s")).toBeDefined();
  fireEvent.click(screen.getByText("Within 60 s"));
  expect(screen.getByText("1,000 requests/s")).toBeDefined();
  fireEvent.click(screen.getByText("Reset"));
  expect(screen.getByText("10 requests/s")).toBeDefined();
  expect(localStorage.getItem("em.read." + path)).toBeNull();
});

it.each(["/", "/library"])(
  "lists planned subjects directly on %s without dead links",
  (path) => {
    render(
      <MemoryRouter initialEntries={[path]}>
        <App />
      </MemoryRouter>,
    );
    for (const subject of curriculum) {
      const row = screen.getByText(subject.name).closest(".row");
      if (subject.items.length) {
        expect(row?.getAttribute("href")).toBe(subject.path);
      } else {
        expect(row?.tagName).not.toBe("A");
        expect(row?.textContent).toContain("Planned");
      }
    }
    expect(screen.getByRole("link", { name: /React/ })).toBeDefined();
    expect(screen.queryByText("Concurrent Rendering")).toBeNull();
  },
);

it("searches planned subjects and published lessons", () => {
  render(
    <MemoryRouter initialEntries={["/library"]}>
      <App />
    </MemoryRouter>,
  );
  const search = screen.getByRole("searchbox");
  fireEvent.change(search, { target: { value: "Deployment" } });
  expect(screen.getByText("Deployment")).toBeDefined();
  fireEvent.change(search, { target: { value: "How React Renders" } });
  expect(screen.getByRole("link", { name: /How React Renders/ })).toBeDefined();
});

it.each([
  [
    "networking/how-the-internet-works/diagnosis",
    "HTTP 404",
    "An HTTP responder was reached.",
  ],
  [
    "backend/request-lifecycle/debug",
    "Save timed out",
    "Establish whether the write committed.",
  ],
  [
    "ui-ux/how-people-use-screens/feedback",
    "Confirmed",
    "Moved to Done. Hidden by the Open filter.",
  ],
  [
    "decision-making/how-decisions-work/reversibility",
    "Shared file format",
    "Plan compatibility before migration.",
  ],
])("explores and resets the scenario in %s", async (route, choice, result) => {
  render(
    <MemoryRouter initialEntries={["/library/" + route]}>
      <App />
    </MemoryRouter>,
  );
  fireEvent.click(await screen.findByRole("button", { name: choice }));
  expect(screen.getByText(result)).toBeDefined();
  fireEvent.click(screen.getByRole("button", { name: "Reset" }));
  expect(screen.queryByText(result)).toBeNull();
});

it("counts actual repeated scans and resets the lookup example", async () => {
  render(
    <MemoryRouter
      initialEntries={[
        "/library/data-structures/choosing-the-right-structure/lookup",
      ]}
    >
      <App />
    </MemoryRouter>,
  );
  fireEvent.click(await screen.findByText("Every ID once"));
  const lab = within(screen.getByRole("region", { name: "Lookup comparison" }));
  expect(lab.getByText(/55 comparisons/)).toBeDefined();
  fireEvent.click(lab.getByText("1000 rows"));
  expect(lab.getByText(/500,500 comparisons/)).toBeDefined();
  expect(lab.getByText(/1000 entries built/)).toBeDefined();
  fireEvent.click(lab.getByText("Reset"));
  expect(lab.getByText(/10 comparisons/)).toBeDefined();
});

it("browses external articles by category and search without changing lessons", () => {
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>,
  );
  fireEvent.click(screen.getByRole("link", { name: "Blogs" }));
  const main = within(screen.getByRole("main"));
  const links = main.getAllByRole("link");
  expect(new Set(links.map((link) => link.getAttribute("href"))).size).toBe(
    links.length,
  );
  for (const link of links) {
    expect(link.getAttribute("href")).toMatch(/^https:\/\//);
    expect(link.getAttribute("target")).toBe("_blank");
    expect(link.getAttribute("rel")).toContain("noopener");
  }
  fireEvent.change(main.getByLabelText("Category"), {
    target: { value: "Rendering and performance" },
  });
  expect(main.getByRole("link", { name: /GitHub/ })).toBeDefined();
  const search = main.getByRole("searchbox");
  fireEvent.change(search, { target: { value: " netflix " } });
  expect(main.getByRole("link").textContent).toContain("TV user interface");
  fireEvent.change(search, { target: { value: "Spotify" } });
  expect(main.getByRole("status").textContent).toBe("No matching articles");
  fireEvent.click(main.getByRole("button", { name: "Clear filters" }));
  expect(main.getAllByRole("link")).toHaveLength(links.length);
  expect(localStorage.getItem("em.v1.lastTopic")).toBeNull();
});
