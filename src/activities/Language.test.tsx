import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, it, expect } from "vitest";
import { Bindings, Generator, Defaults } from "./Language";

afterEach(cleanup);
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }));
it("distinguishes a live binding from a local number", () => {
  render(<Bindings />);
  click("increment()");
  click("increment()");
  expect(screen.getByText("2")).toBeDefined();
  expect(screen.getByText("0")).toBeDefined();
  click("Reset module");
  expect(screen.getAllByText("0")).toHaveLength(2);
});
it("exposes the return value only on the finishing step", () => {
  render(<Generator />);
  for (let i = 0; i < 4; i++) click("it.next()");
  expect(screen.getByText(/value: undefined/).textContent).toContain(
    'value: "Complete", done: true',
  );
  click("New iterator");
  click("it.next()");
  expect(screen.queryByText(/value: undefined/)).toBeNull();
  expect(screen.getByText(/value: "Login"/)).toBeDefined();
});
it("preserves non-nullish falsy values", () => {
  render(<Defaults />);
  for (const input of ["false", '""', "0"]) {
    click(input);
    expect(screen.getAllByText("20")).toHaveLength(1);
  }
  for (const input of ["null", "undefined"]) {
    click(input);
    expect(screen.getAllByText("20")).toHaveLength(2);
  }
});
