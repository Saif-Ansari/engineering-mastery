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
  ["/library/python", "Python Fundamentals"],
  [
    "/library/python/running-your-first-python-program",
    "Running Your First Python Program",
  ],
  [
    "/library/python/variables-numbers-strings-and-booleans",
    "Variables, Numbers, Strings and Booleans",
  ],
  [
    "/library/python/conditions-loops-and-indentation",
    "Conditions, Loops and Indentation",
  ],
  [
    "/library/python/lists-tuples-dictionaries-and-sets",
    "Lists, Tuples, Dictionaries and Sets",
  ],
  [
    "/library/python/functions-arguments-and-scope",
    "Functions, Arguments and Scope",
  ],
  [
    "/library/python/comprehensions-mutability-and-copying",
    "Comprehensions, Mutability and Copying",
  ],
  [
    "/library/python/python-modules-packages-pip-and-virtual-environments",
    "Python Modules, Packages, pip and Virtual Environments",
  ],
  ["/library/python/exceptions-files-and-json", "Exceptions, Files and JSON"],
  [
    "/library/python/classes-objects-and-dataclasses",
    "Classes, Objects and Dataclasses",
  ],
  [
    "/library/python/debugging-python-and-testing-with-pytest",
    "Debugging Python and Testing with pytest",
  ],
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
      expect(row?.getAttribute("href")).toBe(subject.path);
      if (!subject.items.length)
        expect(row?.textContent).toContain(`Planned · ${subject.total} topics`);
    }
    expect(screen.getByRole("link", { name: /React/ })).toBeDefined();
    expect(screen.queryByText("Concurrent Rendering")).toBeNull();
  },
);

it("lists planned topic titles in order without lesson links", () => {
  const planned = curriculum.filter((s) => !s.items.length);
  expect(planned.map((s) => s.name)).toEqual([
    "Distributed Systems and Backend System Design",
    "Advanced Python and TypeScript",
    "Product Engineering, Leadership and Customer Problem-Solving",
  ]);
  for (const subject of planned) {
    render(
      <MemoryRouter initialEntries={[subject.path]}>
        <App />
      </MemoryRouter>,
    );
    const main = screen.getByRole("main");
    expect(within(main).getByRole("heading", { level: 1 }).textContent).toBe(
      subject.name,
    );
    const rows = [...main.querySelectorAll(".row")];
    expect(rows.map((row) => row.tagName)).toEqual(
      subject.outline.map(() => "DIV"),
    );
    expect(rows.map((row) => row.textContent)).toEqual(
      subject.outline.map(
        (title, i) => String(i + 1).padStart(2, "0") + title + "Planned",
      ),
    );
    expect(within(main).getAllByRole("link")).toHaveLength(1);
    cleanup();
  }
});

it("keeps Linux Essentials linked ahead of the planned infrastructure titles", () => {
  const subject = curriculum.find((s) => s.id === "deployment")!;
  expect(subject.name).toBe("Infrastructure, Cloud and DevOps");
  expect(curriculum.some((s) => s.id === "infrastructure")).toBe(false);
  render(
    <MemoryRouter initialEntries={[subject.path]}>
      <App />
    </MemoryRouter>,
  );
  const main = screen.getByRole("main");
  expect(within(main).getByText("1 of 12 topics published.")).toBeDefined();
  const rows = [...main.querySelectorAll(".row")];
  expect(rows.map((row) => row.tagName)).toEqual([
    "A",
    ...subject.outline.slice(1).map(() => "DIV"),
  ]);
  expect(rows[0].getAttribute("href")).toBe(
    "/library/deployment/linux-essentials",
  );
  expect(rows.slice(1).map((row) => row.textContent)).toEqual(
    subject.outline
      .slice(1)
      .map((title, i) => String(i + 2).padStart(2, "0") + title + "Planned"),
  );
});

it("links all ten Python chapters in order with none left planned", () => {
  render(
    <MemoryRouter initialEntries={["/library/python"]}>
      <App />
    </MemoryRouter>,
  );
  const main = screen.getByRole("main");
  expect(within(main).queryByText(/topics published/)).toBeNull();
  const rows = [...main.querySelectorAll(".row")];
  expect(rows.map((row) => row.tagName)).toEqual([
    "A",
    "A",
    "A",
    "A",
    "A",
    "A",
    "A",
    "A",
    "A",
    "A",
  ]);
  expect(rows[0].getAttribute("href")).toBe(
    "/library/python/running-your-first-python-program",
  );
  expect(rows[1].getAttribute("href")).toBe(
    "/library/python/variables-numbers-strings-and-booleans",
  );
  expect(rows[2].getAttribute("href")).toBe(
    "/library/python/conditions-loops-and-indentation",
  );
  expect(rows[3].getAttribute("href")).toBe(
    "/library/python/lists-tuples-dictionaries-and-sets",
  );
  expect(rows[4].getAttribute("href")).toBe(
    "/library/python/functions-arguments-and-scope",
  );
  expect(rows[5].getAttribute("href")).toBe(
    "/library/python/comprehensions-mutability-and-copying",
  );
  expect(rows[6].getAttribute("href")).toBe(
    "/library/python/python-modules-packages-pip-and-virtual-environments",
  );
  expect(rows[7].getAttribute("href")).toBe(
    "/library/python/exceptions-files-and-json",
  );
  expect(rows[8].getAttribute("href")).toBe(
    "/library/python/classes-objects-and-dataclasses",
  );
  expect(rows[9].getAttribute("href")).toBe(
    "/library/python/debugging-python-and-testing-with-pytest",
  );
  expect(main.querySelector(".row.planned")).toBeNull();
});

it("searches planned subjects and published lessons", () => {
  render(
    <MemoryRouter initialEntries={["/library"]}>
      <App />
    </MemoryRouter>,
  );
  const search = screen.getByRole("searchbox");
  fireEvent.change(search, { target: { value: "Payment Ledger" } });
  expect(
    screen.getByRole("link", { name: /Distributed Systems/ }),
  ).toBeDefined();
  fireEvent.change(search, { target: { value: "Infrastructure as Code" } });
  expect(
    screen.getByRole("link", { name: /Infrastructure, Cloud and DevOps/ }),
  ).toBeDefined();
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
  [
    "python/running-your-first-python-program/exercise",
    "Only SyntaxError",
    "Nothing ran.",
  ],
  [
    "python/variables-numbers-strings-and-booleans/exercise",
    "ValueError from int",
    "The text wasn’t a clean whole number.",
  ],
  [
    "python/conditions-loops-and-indentation/exercise",
    "Server errors are always 0",
    "A broader question came first.",
  ],
  [
    "python/lists-tuples-dictionaries-and-sets/exercise",
    "Every service lists every event",
    "All the keys shared one list.",
  ],
  [
    "python/functions-arguments-and-scope/exercise",
    "The new budget is ignored",
    "The assignment made a local name.",
  ],
  [
    "python/comprehensions-mutability-and-copying/exercise",
    "A draft edit reached the live settings",
    "The copy went one level down.",
  ],
  [
    "python/python-modules-packages-pip-and-virtual-environments/exercise",
    "An error from inside a library",
    "A project file named calendar.py hid the standard library’s calendar.",
  ],
  [
    "python/exceptions-files-and-json/exercise",
    "It says No report yet, and the report is there",
    "A broad except put the wrong label on a typo.",
  ],
  [
    "python/classes-objects-and-dataclasses/exercise",
    "Every service has every tag",
    "One list was made in the class body, and every object reached it.",
  ],
  [
    "python/debugging-python-and-testing-with-pytest/exercise",
    "It passes alone and fails in the full run",
    "An earlier test changed a list that both tests share.",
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

it("steps the Python retry loop to its break and final output", async () => {
  render(
    <MemoryRouter
      initialEntries={[
        "/library/python/conditions-loops-and-indentation/trace",
      ]}
    >
      <App />
    </MemoryRouter>,
  );
  const next = await screen.findByRole("button", { name: "Next step" });
  const live = () => screen.getByText(/Simulated run/).parentElement!;
  for (let i = 0; i < 16; i++) fireEvent.click(next);
  expect(document.querySelector(".lit")?.textContent).toBe("        break\n");
  expect(live().querySelector("strong")?.textContent).toBe(
    "Attempt 1 got 503, retry in 1s\nAttempt 2 got 429, retry in 2s",
  );
  fireEvent.click(next);
  expect(live().querySelector("strong")?.textContent).toContain(
    "Result: ok after 3 attempts",
  );
  expect(screen.getByRole("button", { name: "Replay" })).toBeDefined();
});

it("steps the Python status tracker through a flip to its final output", async () => {
  render(
    <MemoryRouter
      initialEntries={[
        "/library/python/lists-tuples-dictionaries-and-sets/trace",
      ]}
    >
      <App />
    </MemoryRouter>,
  );
  const next = await screen.findByRole("button", { name: "Next step" });
  const live = () => screen.getByText(/Simulated run/).parentElement!;
  for (let i = 0; i < 11; i++) fireEvent.click(next);
  expect(document.querySelector(".lit")?.textContent).toBe(
    "        flips[name] = n + 1\n",
  );
  expect(live().textContent).toContain("n 0 · flips {'auth': 1}");
  expect(live().querySelector("strong")?.textContent).toBe("—");
  for (let i = 0; i < 12; i++) fireEvent.click(next);
  expect(live().querySelector("strong")?.textContent).toBe(
    "{'auth': 'down', 'tasks': 'down'}\n{'auth': 2}\nDown: ['auth', 'tasks']",
  );
  expect(screen.getByRole("button", { name: "Replay" })).toBeDefined();
});

it("steps the Python paging helper through two calls to its final output", async () => {
  render(
    <MemoryRouter
      initialEntries={["/library/python/functions-arguments-and-scope/trace"]}
    >
      <App />
    </MemoryRouter>,
  );
  const next = await screen.findByRole("button", { name: "Next step" });
  const live = () => screen.getByText(/Simulated run/).parentElement!;
  for (let i = 0; i < 8; i++) fireEvent.click(next);
  expect(document.querySelector(".lit")?.textContent).toBe(
    "    return rate > limit\n",
  );
  expect(live().textContent).toContain("In over: rate 0.03 · limit 0.02");
  for (let i = 0; i < 2; i++) fireEvent.click(next);
  expect(document.querySelector(".lit")?.textContent).toBe(
    "        rate = 0.0\n",
  );
  expect(live().textContent).toContain(
    "In note: rate 0.0 · File level: rate 0.03",
  );
  expect(live().querySelector("strong")?.textContent).toBe("—");
  for (let i = 0; i < 9; i++) fireEvent.click(next);
  expect(live().querySelector("strong")?.textContent).toBe(
    "1 1 0.03\n['auth'] False",
  );
  expect(screen.getByRole("button", { name: "Replay" })).toBeDefined();
});

it("steps the Python response builder through a shared list to its final output", async () => {
  render(
    <MemoryRouter
      initialEntries={[
        "/library/python/comprehensions-mutability-and-copying/trace",
      ]}
    >
      <App />
    </MemoryRouter>,
  );
  const next = await screen.findByRole("button", { name: "Next step" });
  const live = () => screen.getByText(/Simulated run/).parentElement!;
  for (let i = 0; i < 6; i++) fireEvent.click(next);
  expect(document.querySelector(".lit")?.textContent).toBe(
    '    out["tags"].append("new")\n',
  );
  expect(live().textContent).toContain(
    "In mark: row tags ['db', 'new'] · out tags ['db', 'new']",
  );
  expect(live().querySelector("strong")?.textContent).toBe("—");
  for (let i = 0; i < 9; i++) fireEvent.click(next);
  expect(document.querySelector(".lit")?.textContent).toBe(
    '        if r["id"] > 11]\n',
  );
  expect(live().textContent).toContain("r is new[1] · r['id'] 12");
  for (let i = 0; i < 8; i++) fireEvent.click(next);
  expect(live().querySelector("strong")?.textContent).toBe(
    "{1: 2, 2: 1}\n11 1\nTrue\n['new']",
  );
  expect(screen.getByRole("button", { name: "Replay" })).toBeDefined();
});

it("steps the Python two-file program through one import to its final output", async () => {
  render(
    <MemoryRouter
      initialEntries={[
        "/library/python/python-modules-packages-pip-and-virtual-environments/trace",
      ]}
    >
      <App />
    </MemoryRouter>,
  );
  const next = await screen.findByRole("button", { name: "Next step" });
  const live = () => screen.getByText(/Simulated run/).parentElement!;
  for (let i = 0; i < 2; i++) fireEvent.click(next);
  expect(document.querySelector(".lit")?.textContent).toBe(
    'print("loading limits")\n',
  );
  expect(live().querySelector("strong")?.textContent).toBe("loading limits");
  for (let i = 0; i < 5; i++) fireEvent.click(next);
  expect(document.querySelector(".lit")?.textContent).toBe(
    "import limits as lim\n",
  );
  expect(live().textContent).toContain("lim and limits are one module");
  expect(live().querySelector("strong")?.textContent).toBe("loading limits");
  for (let i = 0; i < 5; i++) fireEvent.click(next);
  expect(document.querySelector(".lit")?.textContent).toBe(
    "    return count <= RPM[name]\n",
  );
  expect(live().textContent).toContain("In allowed: count 61 · RPM['auth'] 60");
  for (let i = 0; i < 4; i++) fireEvent.click(next);
  expect(live().querySelector("strong")?.textContent).toBe(
    "loading limits\nTrue\nFalse\nTrue\n__main__ limits",
  );
  expect(screen.getByRole("button", { name: "Replay" })).toBeDefined();
});

it("steps the Python loader through a handled error to its final output", async () => {
  render(
    <MemoryRouter
      initialEntries={["/library/python/exceptions-files-and-json/trace"]}
    >
      <App />
    </MemoryRouter>,
  );
  const next = await screen.findByRole("button", { name: "Next step" });
  const live = () => screen.getByText(/Simulated run/).parentElement!;
  for (let i = 0; i < 13; i++) fireEvent.click(next);
  expect(document.querySelector(".lit")?.textContent).toBe(
    '            print("seen", row)\n',
  );
  expect(live().querySelector("strong")?.textContent).toBe("seen a=1");
  for (let i = 0; i < 4; i++) fireEvent.click(next);
  expect(document.querySelector(".lit")?.textContent).toBe(
    "        except ValueError:\n",
  );
  expect(live().textContent).toContain("a ValueError arrived");
  for (let i = 0; i < 2; i++) fireEvent.click(next);
  expect(document.querySelector(".lit")?.textContent).toBe(
    "            continue\n",
  );
  expect(live().querySelector("strong")?.textContent).toBe("seen a=1");
  fireEvent.click(next);
  expect(document.querySelector(".lit")?.textContent).toBe(
    '            print("seen", row)\n',
  );
  expect(live().querySelector("strong")?.textContent).toBe("seen a=1\nseen b");
  for (let i = 0; i < 11; i++) fireEvent.click(next);
  expect(live().querySelector("strong")?.textContent).toBe(
    "seen a=1\nseen b\nseen c=x\n({'a': 1}, 2)",
  );
  expect(screen.getByRole("button", { name: "Replay" })).toBeDefined();
});

it("steps the Python meter through class and instance attributes to its final output", async () => {
  render(
    <MemoryRouter
      initialEntries={["/library/python/classes-objects-and-dataclasses/trace"]}
    >
      <App />
    </MemoryRouter>,
  );
  const next = await screen.findByRole("button", { name: "Next step" });
  const live = () => screen.getByText(/Simulated run/).parentElement!;
  for (let i = 0; i < 13; i++) fireEvent.click(next);
  expect(document.querySelector(".lit")?.textContent).toBe(
    "        self.used += self.cost\n",
  );
  expect(live().textContent).toContain(
    "self.cost 1 (from the class) · object 1 used 1",
  );
  expect(live().querySelector("strong")?.textContent).toBe("—");
  for (let i = 0; i < 5; i++) fireEvent.click(next);
  expect(document.querySelector(".lit")?.textContent).toBe("c.cost = 5\n");
  expect(live().textContent).toContain("Meter.cost 1");
  for (let i = 0; i < 2; i++) fireEvent.click(next);
  expect(live().textContent).toContain("self.cost 5 (its own)");
  for (let i = 0; i < 4; i++) fireEvent.click(next);
  expect(live().textContent).toContain(
    "self.cost 2 (from the class) · object 1 used 4",
  );
  for (let i = 0; i < 2; i++) fireEvent.click(next);
  expect(live().querySelector("strong")?.textContent).toBe("4 5");
  for (let i = 0; i < 2; i++) fireEvent.click(next);
  expect(live().querySelector("strong")?.textContent).toBe(
    "4 5\nFalse True\n{'name': 'auth', 'used': 5, 'cost': 5}",
  );
  expect(screen.getByRole("button", { name: "Replay" })).toBeDefined();
});

it("steps the pytest run through a yield fixture to its final summary", async () => {
  render(
    <MemoryRouter
      initialEntries={[
        "/library/python/debugging-python-and-testing-with-pytest/trace",
      ]}
    >
      <App />
    </MemoryRouter>,
  );
  const next = await screen.findByRole("button", { name: "Next step" });
  const live = () => screen.getByText(/Simulated run/).parentElement!;
  for (let i = 0; i < 9; i++) fireEvent.click(next);
  expect(document.querySelector(".lit")?.textContent).toBe(
    "    yield [3, 1]\n",
  );
  expect(live().querySelector("strong")?.textContent).toBe("—");
  for (let i = 0; i < 3; i++) fireEvent.click(next);
  expect(document.querySelector(".lit")?.textContent).toBe(
    '    log.append("close")\n',
  );
  expect(live().textContent).toContain("In box: log ['open', 'close']");
  expect(live().querySelector("strong")?.textContent).toBe(".");
  for (let i = 0; i < 4; i++) fireEvent.click(next);
  expect(live().textContent).toContain("box [3, 1, 5] · n 5 · want 9");
  for (let i = 0; i < 4; i++) fireEvent.click(next);
  expect(document.querySelector(".lit")?.textContent).toBe(
    "    print(len(log))\n",
  );
  expect(live().querySelector("strong")?.textContent).toBe("..4");
  for (let i = 0; i < 2; i++) fireEvent.click(next);
  expect(document.querySelector(".lit")).toBeNull();
  expect(live().querySelector("strong")?.textContent).toBe(
    "..4\n.\n3 passed in 0.00s",
  );
  expect(screen.getByRole("button", { name: "Replay" })).toBeDefined();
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
