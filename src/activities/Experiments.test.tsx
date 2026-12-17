import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { Closures, Identity, Lookup, Receiver } from "./Experiments";

afterEach(cleanup);
function click(name: string) {
  fireEvent.click(screen.getByRole("button", { name }));
}
it("reruns an edit against shared and distinct objects", () => {
  render(<Identity />);
  click("Edit task2.title");
  expect(screen.getAllByText("A · Fix signup")).toHaveLength(2);
  click("Copy with spread");
  expect(screen.getByText("A · Fix login")).toBeDefined();
  expect(screen.getByText("B · Fix signup")).toBeDefined();
  click("Reset");
  expect(screen.getAllByText("A · Fix login")).toHaveLength(2);
});
it("keeps independent counts and resets the underlying closures", () => {
  render(<Closures />);
  click("a.increment()");
  click("a.increment()");
  expect(screen.getByText("2")).toBeDefined();
  expect(screen.getByText("0")).toBeDefined();
  click("Reset");
  click("a.increment()");
  click("b.increment()");
  expect(screen.getAllByText("1")).toHaveLength(2);
});
it("demonstrates strict calls and binding", () => {
  render(<Receiver />);
  click("show()");
  expect(screen.getByText("TypeError")).toBeDefined();
  click("show.call(other)");
  expect(screen.getByText("Other")).toBeDefined();
  click("bound.call(other)");
  expect(screen.getByText("Fix login")).toBeDefined();
});
it("resolves inherited, shadowed and missing properties", () => {
  render(<Lookup />);
  expect(screen.getAllByText("open")).toHaveLength(2);
  click('task.status = "done"');
  click("delete base.status");
  expect(screen.getAllByText("done")).toHaveLength(2);
  click("delete task.status");
  expect(screen.getByText("undefined")).toBeDefined();
});
