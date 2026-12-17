import { afterEach, it, expect } from "vitest";
import { cleanup, screen, fireEvent, render } from "@testing-library/react";
import { PropsLab } from "./PropsLab";
afterEach(cleanup);
function click(name: string) {
  fireEvent.click(screen.getByRole("button", { name }));
}
it("compares object identities even when the titles match", () => {
  render(<PropsLab />);
  click("Copy all tasks");
  expect(screen.getAllByText("New object")).toHaveLength(3);
  click("Copy edited task");
  expect(screen.getAllByText("Same object")).toHaveLength(2);
  expect(screen.getByText("Publish")).toBeDefined();
  click("Reset");
  expect(screen.getByText("Ship")).toBeDefined();
});
