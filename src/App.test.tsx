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
  [
    "/library/deployment/running-a-linux-service",
    "Running a Linux Service with SSH, systemd and Nginx",
  ],
  [
    "/library/deployment/git-branching-merging-and-pull-requests",
    "Git Branching, Merging and Pull Requests",
  ],
  [
    "/library/deployment/docker-images-containers-and-compose",
    "Docker Images, Containers and Docker Compose",
  ],
  [
    "/library/deployment/secrets-and-configuration",
    "Secrets and Configuration",
  ],
  [
    "/library/deployment/ci-cd-pipelines-with-github-actions",
    "CI/CD Pipelines with GitHub Actions",
  ],
  [
    "/library/deployment/cloud-compute-storage-and-managed-services",
    "Cloud Compute, Storage and Managed Services",
  ],
  [
    "/library/deployment/cloud-iam-roles-policies-and-least-privilege",
    "Cloud IAM Roles, Policies and Least Privilege",
  ],
  [
    "/library/deployment/infrastructure-as-code-with-terraform",
    "Infrastructure as Code with Terraform",
  ],
  [
    "/library/deployment/container-orchestration-with-kubernetes",
    "Container Orchestration with Kubernetes",
  ],
  [
    "/library/deployment/deployment-strategies-and-rollbacks",
    "Rolling, Blue-Green and Canary Deployments and Rollbacks",
  ],
  [
    "/library/deployment/estimating-capacity-and-managing-cloud-costs",
    "Estimating Capacity and Managing Cloud Costs",
  ],
  [
    "/library/product-engineering/framing-an-ambiguous-problem",
    "Framing an Ambiguous Problem",
  ],
  [
    "/library/product-engineering/understanding-the-customer-problem",
    "Understanding the Customer Problem",
  ],
  [
    "/library/product-engineering/discovery-interviews-and-evidence",
    "Discovery Interviews and Evidence",
  ],
  [
    "/library/product-engineering/how-the-business-works-and-where-engineering-fits",
    "How the Business Works and Where Engineering Fits",
  ],
  [
    "/library/product-engineering/prioritization-opportunity-cost-and-saying-no",
    "Prioritization, Opportunity Cost and Saying No",
  ],
  [
    "/library/product-engineering/scoping-slicing-and-estimating-work",
    "Scoping, Slicing and Estimating Work",
  ],
  [
    "/library/product-engineering/trading-off-scope-quality-and-time",
    "Trading Off Scope, Quality and Time",
  ],
  [
    "/library/product-engineering/technical-debt-and-build-or-buy-as-business-cases",
    "Technical Debt and Build-or-Buy as Business Cases",
  ],
  [
    "/library/product-engineering/design-documents-and-written-communication",
    "Design Documents and Written Communication",
  ],
  [
    "/library/product-engineering/leading-a-large-project-from-start-to-finish",
    "Leading a Large Project from Start to Finish",
  ],
  [
    "/library/product-engineering/defining-and-measuring-outcomes",
    "Defining and Measuring Outcomes",
  ],
  [
    "/library/product-engineering/experiments-and-ab-tests",
    "Experiments and A/B Tests",
  ],
  [
    "/library/product-engineering/working-across-functions-and-managing-up",
    "Working Across Functions and Managing Up",
  ],
  [
    "/library/product-engineering/leading-without-authority",
    "Leading Without Authority",
  ],
  [
    "/library/product-engineering/mentoring-sponsorship-and-delegation",
    "Mentoring, Sponsorship and Delegation",
  ],
  [
    "/library/product-engineering/technical-strategy-and-direction",
    "Technical Strategy and Direction",
  ],
  [
    "/library/product-engineering/customer-escalations-incidents-and-postmortems",
    "Customer Escalations, Incidents and Postmortems",
  ],
  [
    "/library/product-engineering/telling-your-story-in-a-behavioral-interview",
    "Telling Your Story in a Behavioral Interview",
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

it("links the published product engineering lessons in order and lists the rest as planned", () => {
  const subject = curriculum.find((s) => s.id === "product-engineering")!;
  const productLessons = [
    "framing-an-ambiguous-problem",
    "understanding-the-customer-problem",
    "discovery-interviews-and-evidence",
    "how-the-business-works-and-where-engineering-fits",
    "prioritization-opportunity-cost-and-saying-no",
    "scoping-slicing-and-estimating-work",
    "trading-off-scope-quality-and-time",
    "technical-debt-and-build-or-buy-as-business-cases",
    "design-documents-and-written-communication",
    "leading-a-large-project-from-start-to-finish",
    "defining-and-measuring-outcomes",
    "experiments-and-ab-tests",
    "working-across-functions-and-managing-up",
    "leading-without-authority",
    "mentoring-sponsorship-and-delegation",
    "technical-strategy-and-direction",
    "customer-escalations-incidents-and-postmortems",
    "telling-your-story-in-a-behavioral-interview",
  ];
  render(
    <MemoryRouter initialEntries={[subject.path]}>
      <App />
    </MemoryRouter>,
  );
  const main = screen.getByRole("main");
  const done = productLessons.length;
  expect(subject.outline).toHaveLength(18);
  expect(subject.items).toHaveLength(done);
  expect(
    within(main).queryAllByText(done + " of 18 topics published."),
  ).toHaveLength(done < 18 ? 1 : 0);
  const rows = [...main.querySelectorAll(".row")];
  expect(rows.map((row) => row.getAttribute("href"))).toEqual([
    ...productLessons.map((id) => "/library/product-engineering/" + id),
    ...subject.outline.slice(done).map(() => null),
  ]);
  expect(rows.slice(done).map((row) => row.textContent)).toEqual(
    subject.outline
      .slice(done)
      .map(
        (title, i) => String(i + done + 1).padStart(2, "0") + title + "Planned",
      ),
  );
});

it("links all twelve infrastructure lessons in order with none left planned", () => {
  const subject = curriculum.find((s) => s.id === "deployment")!;
  const published = [
    "linux-essentials",
    "running-a-linux-service",
    "git-branching-merging-and-pull-requests",
    "docker-images-containers-and-compose",
    "secrets-and-configuration",
    "ci-cd-pipelines-with-github-actions",
    "cloud-compute-storage-and-managed-services",
    "cloud-iam-roles-policies-and-least-privilege",
    "infrastructure-as-code-with-terraform",
    "container-orchestration-with-kubernetes",
    "deployment-strategies-and-rollbacks",
    "estimating-capacity-and-managing-cloud-costs",
  ];
  expect(subject.name).toBe("Infrastructure, Cloud and DevOps");
  expect(curriculum.some((s) => s.id === "infrastructure")).toBe(false);
  render(
    <MemoryRouter initialEntries={[subject.path]}>
      <App />
    </MemoryRouter>,
  );
  const main = screen.getByRole("main");
  expect(published).toHaveLength(subject.outline.length);
  expect(within(main).queryByText(/topics published\./)).toBeNull();
  expect(within(main).queryByText("Planned")).toBeNull();
  const rows = [...main.querySelectorAll(".row")];
  expect(rows.map((row) => row.getAttribute("href"))).toEqual(
    published.map((id) => "/library/deployment/" + id),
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
  [
    "deployment/running-a-linux-service/exercise",
    "Read the service status",
    "tasks.service is failed. The log says: Cannot find module './routes'.",
  ],
  [
    "deployment/git-branching-merging-and-pull-requests/exercise",
    "Keep your version of the file",
    "The conflict is gone. So is your teammate’s change.",
  ],
  [
    "deployment/docker-images-containers-and-compose/exercise",
    "List stopped containers and read the logs",
    "Status: Exited (1). The log says: getaddrinfo ENOTFOUND db.",
  ],
  [
    "deployment/secrets-and-configuration/exercise",
    "Delete the key from config.js and commit",
    "The file is clean. The key still works and is still in the history.",
  ],
  [
    "deployment/ci-cd-pipelines-with-github-actions/exercise",
    "Run the test locally with TZ=UTC",
    "The test now fails on your laptop too.",
  ],
  [
    "deployment/cloud-compute-storage-and-managed-services/exercise",
    "Save uploads to object storage",
    "Both containers read the same files, and a deploy no longer deletes them.",
  ],
  [
    "deployment/cloud-iam-roles-policies-and-least-privilege/exercise",
    "Attach AdministratorAccess to the role",
    "The upload works. The app can now also delete every database in the account.",
  ],
  [
    "deployment/infrastructure-as-code-with-terraform/exercise",
    "Approve, it is one line",
    "The pipeline deletes the database and creates an empty one. The app starts with no tasks.",
  ],
  [
    "deployment/container-orchestration-with-kubernetes/exercise",
    "Delete the pod so it starts fresh",
    "A new pod appears and reaches CrashLoopBackOff 20 seconds later.",
  ],
  [
    "deployment/deployment-strategies-and-rollbacks/exercise",
    "Continue to 25% and watch more closely",
    "Five times more users now see errors. The cause is still unknown.",
  ],
  [
    "deployment/estimating-capacity-and-managing-cloud-costs/exercise",
    "Move the app servers to a smaller size",
    "The bill drops by 40 dollars. Pages become slower at peak. The forecast is still 500 dollars.",
  ],
  [
    "product-engineering/framing-an-ambiguous-problem/exercise",
    "Start the technical design for SSO",
    "After 6 weeks SSO works. The number of lost deals stays almost the same.",
  ],
  [
    "product-engineering/understanding-the-customer-problem/exercise",
    "Ask what happened the last time they needed this",
    "An employee pasted a client’s password into a comment by mistake, and nobody could remove it for three days.",
  ],
  [
    "product-engineering/discovery-interviews-and-evidence/exercise",
    "Ask about the last deadline that was missed",
    "Jonas describes last Tuesday. The deadline was known. The task was blocked by a client who had not sent a file, and nobody had told the project lead.",
  ],
  [
    "product-engineering/how-the-business-works-and-where-engineering-fits/exercise",
    "Build the audit log that the four large companies asked for",
    "Two of the four companies sign within the quarter. Together they bring 1,400 seats, about 14,000 dollars per month.",
  ],
  [
    "product-engineering/prioritization-opportunity-cost-and-saying-no/exercise",
    "Show the trade and look for a smaller version",
    "You learn that the goal is 200 trial sign-ups at the stand. A prepared demo account with sample data takes 3 days and fits the reserve.",
  ],
  [
    "product-engineering/scoping-slicing-and-estimating-work/exercise",
    "“Two weeks should be fine.”",
    "Daniel tells the customer “two weeks”. The work includes attachments, comments, access rights and tasks that link to other projects. It takes six weeks. The customer complains in week three.",
  ],
  [
    "product-engineering/trading-off-scope-quality-and-time/exercise",
    "Ship on the date with a visible guard for this case",
    "A timer that reaches midnight stops and shows “Timer stopped at midnight. Start a new one to continue.” No hours land on the wrong day. The full fix ships a week later.",
  ],
  [
    "product-engineering/technical-debt-and-build-or-buy-as-business-cases/exercise",
    "Ask where the interest is, and propose tests instead",
    "You agree that nobody touches the module for now. Tomas spends three days writing tests that record what the current code does for 200 real invoices.",
  ],
  [
    "product-engineering/design-documents-and-written-communication/exercise",
    "Status first, then done, risk and need",
    "Omar asks the mobile lead the same day whether the store review can be sped up. Priya tells Vesta that the web app is protected now and phones follow in two to three weeks.",
  ],
  [
    "product-engineering/leading-a-large-project-from-start-to-finish/exercise",
    "Accept it. Sara is reliable and knows her work",
    "In week 11, stream B is still not complete. The security review starts late and ends in week 15. The Meridian trial moves by two weeks.",
  ],
  [
    "product-engineering/defining-and-measuring-outcomes/exercise",
    "Thank Arun, and look together at sent reports and repeat use",
    "You both see that 150 extra reports were created and almost none were sent. The button mostly produces drafts that people close. Arun changes it to appear only for workspaces that have sent a report before.",
  ],
  [
    "product-engineering/experiments-and-ab-tests/exercise",
    "Continue to the planned 173 trials per group, and say when the answer comes",
    "In week 10 the result is 40.7% against 56.1%, with an interval from 5 to 26 points. B is released with a result that people can rely on.",
  ],
  [
    "product-engineering/working-across-functions-and-managing-up/exercise",
    "Talk to Daniel now, then solve it with Lena, then fix how questions reach engineering",
    "You learn that Brightway needs to see hours from Clockhand on tasks by the end of April for an internal audit. Lena moves the connection forward, and a first version is committed for 2027-04-20. Daniel calls the customer with the corrected date, and they sign.",
  ],
  [
    "product-engineering/leading-without-authority/exercise",
    "Accept the deadline, ask to talk for twenty minutes, and find out what would make it possible later",
    "Sara tells you about a logging standard that was forced on her team two years ago. You agree that Billing does nothing before the deadline, that new Billing addresses use the format, and that you prepare the conversion for her review afterward. Billing converts in two days, eight weeks later.",
  ],
  [
    "product-engineering/mentoring-sponsorship-and-delegation/exercise",
    "Sit down with him, ask what he has tried, and guide him with questions to a way of measuring where the time goes",
    "In thirty minutes, Arun measures the steps and sees that loading all tasks takes 90% of the time. He proposes filtering in the database himself. You agree to talk again the next morning. He finishes on Friday.",
  ],
  [
    "product-engineering/technical-strategy-and-direction/exercise",
    "Ask for the one-page case, and offer to help test the main database against the real need this week",
    "The team measures. The largest customer has 8,000 tasks and about 12,000 dependencies. A recursive query on the main database answers the needed questions in under 50 milliseconds. Ben decides to stay with the main database, and the case is filed with a note on when to reconsider.",
  ],
  [
    "product-engineering/customer-escalations-incidents-and-postmortems/exercise",
    "Roll back the 08:35 release now, and investigate the fault afterward",
    "The rollback starts at 09:38 and completes at 09:46. Task lists return for all 23 workspaces. Priya confirms with Northwind at 09:49. Arun finds the fault calmly that afternoon, and the two other features are released again on Tuesday.",
  ],
  [
    "product-engineering/telling-your-story-in-a-behavioral-interview/exercise",
    "Tell the import story: what happened, your own part, what you did at once, what you understood, what you changed",
    "The interviewer asks two follow-up questions about the deadline you had set yourself and writes: “Real failure with customer impact. Clear about own part. Acted immediately and informed others. Specific, lasting change in practice. Proposed a system fix as well.”",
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
