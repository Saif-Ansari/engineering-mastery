import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, it, expect } from "vitest";
import { RenderTrace } from "./RenderTrace";
import { DependencyLab } from "./DependencyLab";
import { ImageTiming } from "./ImageTiming";
afterEach(cleanup);
function click(name: string) {
  fireEvent.click(screen.getByRole("button", { name }));
}
it("changes the live count only after commit", () => {
  render(<RenderTrace />);
  for (const last of ["Discard draft", "Commit"]) {
    click("Show open tasks");
    click("Start render");
    click("Finish render");
    expect(screen.getByText("3 · All")).toBeDefined();
    click(last);
    expect(
      screen.getByText(last === "Commit" ? "2 · Open" : "3 · All"),
    ).toBeDefined();
    expect(screen.getByText("None")).toBeDefined();
  }
});
it("blocks only jobs depending on a failed task", () => {
  render(<DependencyLab />);
  click("Fail Task");
  expect(screen.getAllByText("Blocked")).toHaveLength(2);
  click("Finish Profile");
  click("Reset");
  click("Finish Task");
  click("Finish Comments");
  expect(screen.queryByText("Finish Summary")).toBeNull();
  click("Finish Profile");
  click("Finish Summary");
  expect(screen.getByText("All four jobs finished.")).toBeDefined();
});
it("accounts for the hidden image even after an earlier download", () => {
  render(<ImageTiming />);
  click("Smaller image");
  click("Discover in HTML");
  expect(screen.getByText("Image visible at 4.0 s")).toBeDefined();
  click("Remove display delay");
  expect(screen.getByText("Image visible at 0.8 s")).toBeDefined();
  click("Reset");
  expect(screen.getByText("Image visible at 4.0 s")).toBeDefined();
});
