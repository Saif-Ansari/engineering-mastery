import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, it, expect } from "vitest";
import { MemoryRouter } from "react-router";
import { App } from "../App";
import { FocusLab, FormLab } from "./FocusExamples";
import { HistoryLab } from "./HistoryLab";
import { ContextLab } from "./ContextLab";
import { CacheLab } from "./CacheLab";
afterEach(() => {
  cleanup();
  localStorage.clear();
});
function click(name: string) {
  fireEvent.click(screen.getByRole("button", { name }));
}
it("selects the current title through the child handle", () => {
  render(<FocusLab />);
  const input = screen.getByRole<HTMLInputElement>("textbox");
  fireEvent.change(input, { target: { value: "Edited" } });
  click("Select title");
  expect(document.activeElement).toBe(input);
  expect([input.selectionStart, input.selectionEnd]).toEqual([0, 6]);
});
it("focuses the invalid field, explains the error and accepts a correction", () => {
  render(<FormLab />);
  const input = screen.getByRole("textbox");
  click("Save title");
  expect(document.activeElement).toBe(input);
  expect(input.getAttribute("aria-invalid")).toBe("true");
  expect(input.getAttribute("aria-describedby")).toBe(
    screen.getByRole("alert").id,
  );
  fireEvent.change(input, { target: { value: "Review" } });
  click("Save title");
  expect(input.getAttribute("aria-invalid")).toBe("false");
  expect(screen.getByRole("status").textContent).toContain("Title accepted");
});
it("clears the old future when editing after undo", () => {
  render(<HistoryLab />);
  click("Set Review");
  click("Undo");
  click("Redo");
  expect(screen.getByText("Now · Review")).toBeDefined();
  click("Undo");
  click("Set Publish");
  expect(
    screen.getByRole("button", { name: "Redo" }).hasAttribute("disabled"),
  ).toBe(true);
  click("Reset");
  expect(screen.getByText("Now · Draft")).toBeDefined();
});
it("reads the nearest project provider", () => {
  render(<ContextLab />);
  click("Switch project");
  expect(screen.getByText("Demo")).toBeDefined();
  expect(screen.getByText("Travel")).toBeDefined();
  click("Override preview");
  expect(screen.getAllByText("Travel")).toHaveLength(2);
  expect(screen.getByText("No project")).toBeDefined();
});
it("shows the relevant security decision without storing completion", async () => {
  const path = "/library/frontend-system-design/security";
  render(
    <MemoryRouter initialEntries={[path + "/threats"]}>
      <App />
    </MemoryRouter>,
  );
  fireEvent.click(await screen.findByText("Move between projects"));
  expect(screen.getByText("Check both ends of the move.")).toBeDefined();
  expect(localStorage.getItem("em.read." + path)).toBeNull();
});
it("refreshes recency on hits and evicts the oldest entry", () => {
  render(<CacheLab />);
  click("Read A");
  click("Read B");
  click("Read A");
  expect(screen.getByText("Hit · A")).toBeDefined();
  click("Read C");
  expect(screen.getByText("Miss · C displaced B")).toBeDefined();
  expect(screen.getByText(/newest · A → C/)).toBeDefined();
  click("Reset");
  expect(screen.getByText(/newest · empty/)).toBeDefined();
});
