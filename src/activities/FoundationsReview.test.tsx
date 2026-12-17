import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, expect, it } from "vitest";
import { App } from "../App";
import { QueueLab, RecordsLab } from "./StateAndIdentity";

afterEach(() => {
  cleanup();
  localStorage.clear();
});

it.each(["networking/how-the-internet-works", "backend/request-lifecycle"])(
  "keeps saved sections and supports replay in %s",
  async (topic) => {
    const path = "/library/" + topic + "/journey";
    localStorage.setItem("em.saved." + path, "yes");
    render(
      <MemoryRouter initialEntries={[path]}>
        <App />
      </MemoryRouter>,
    );
    const lab = within(
      await screen.findByRole("region", { name: "Follow task 42" }),
    );
    expect(
      screen
        .getByRole("button", { name: "Saved" })
        .getAttribute("aria-pressed"),
    ).toBe("true");
    for (let step = 0; step < 3; step++)
      fireEvent.click(lab.getByText("Next step"));
    expect(lab.getByText(/Review checkout/)).toBeDefined();
    fireEvent.click(lab.getByText("Back"));
    expect(lab.getByText("Step 3 of 4")).toBeDefined();
    fireEvent.click(lab.getByText("Next step"));
    fireEvent.click(lab.getByText("Replay"));
    expect(lab.getByText("Step 1 of 4")).toBeDefined();
    expect(localStorage.getItem("em.read./library/" + topic)).toBeNull();
  },
);

it("queues replacements and updater functions in order", () => {
  render(<QueueLab />);
  for (const [label, count] of [
    ["Replace three times", 1],
    ["Increment three times", 4],
    ["Mix updates", 2],
    ["Reset", 0],
  ] as const) {
    fireEvent.click(screen.getByText(label));
    expect(screen.getByText("Count · " + count)).toBeDefined();
  }
});

it("shares the owner and preserves the other task when editing and sorting", () => {
  render(<RecordsLab />);
  fireEvent.click(screen.getByText("Rename owner"));
  expect(screen.getAllByText("u7 · Sam")).toHaveLength(2);
  fireEvent.click(screen.getByText("Edit t1"));
  fireEvent.click(screen.getByText("Reverse order"));
  expect(screen.getByText(/Changed references/).textContent).toMatch(
    /t1, u7, order$/,
  );
  expect(screen.getByRole("status").textContent).toMatch(
    /^t2 · Publish.*t1 · Check layout/,
  );
  fireEvent.click(screen.getByText("Reset"));
  expect(screen.getAllByText("u7 · Jo")).toHaveLength(2);
});

it("changes the design recommendation with the page", async () => {
  render(
    <MemoryRouter
      initialEntries={[
        "/library/frontend-system-design/architecture/rendering",
      ]}
    >
      <App />
    </MemoryRouter>,
  );
  fireEvent.click(await screen.findByText("Private cart"));
  expect(screen.getByText("Keep the response private.")).toBeDefined();
  fireEvent.click(screen.getByText("Returns policy"));
  expect(screen.getByText("Prepare the page ahead of time.")).toBeDefined();
});
