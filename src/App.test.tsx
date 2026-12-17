import { fireEvent, cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, expect, it } from "vitest";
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
    expect(screen.getByText("Backend Engineering").closest("a")).toBeNull();
    expect(
      screen.getByText("Networking").closest(".row")?.textContent,
    ).toContain("Planned");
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
  fireEvent.change(search, { target: { value: "Practical Data" } });
  expect(screen.getByText("Practical Data Structures")).toBeDefined();
  fireEvent.change(search, { target: { value: "How React Renders" } });
  expect(screen.getByRole("link", { name: /How React Renders/ })).toBeDefined();
});
