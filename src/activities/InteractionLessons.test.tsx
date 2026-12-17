import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, it, expect } from "vitest";
import { StrictMode } from "react";
import { RequestRace } from "./RequestRace";
import { RequestTiming } from "./RequestTiming";
import { VisibleTree } from "./VisibleTree";

afterEach(cleanup);
function click(name: string) {
  fireEvent.click(screen.getByRole("button", { name }));
}
it("ignores late replies after switching tasks, including under Strict Mode", () => {
  render(
    <StrictMode>
      <RequestRace />
    </StrictMode>,
  );
  click("Open task 43");
  click("Reply 43");
  expect(screen.getAllByText("Fix search")).toHaveLength(2);
  click("Reply 42");
  expect(
    screen.getByText("Fix search").closest(".lab-pair")?.textContent,
  ).toContain("Ignore old replies");
  expect(
    screen.getByText("Review checkout").closest(".lab-pair")?.textContent,
  ).toContain("Accept every reply");
  click("Reset");
  click("Open task 43");
  click("Reply 42");
  expect(screen.getByText("Waiting")).toBeDefined();
  click("Reply 43");
  expect(screen.getAllByText("Fix search")).toHaveLength(2);
});
it("remembers open descendants when their parent is collapsed", () => {
  render(<VisibleTree />);
  click("API");
  expect(screen.getByText("Routes")).toBeDefined();
  click("Build");
  expect(screen.queryByText("Routes")).toBeNull();
  click("Build");
  expect(screen.getByText("Routes")).toBeDefined();
  click("Reset");
  expect(screen.queryByText("Routes")).toBeNull();
});
it("uses the sum or longest duration depending on request order", () => {
  render(<RequestTiming />);
  expect(screen.getByText("Ready in 480 ms")).toBeDefined();
  click("Together");
  expect(screen.getByText("Ready in 200 ms")).toBeDefined();
  click("300 ms round trip");
  expect(screen.getByText("Ready in 400 ms")).toBeDefined();
  click("One at a time");
  expect(screen.getByText("Ready in 1080 ms")).toBeDefined();
  click("Reset");
  expect(screen.getByText("Ready in 480 ms")).toBeDefined();
});
