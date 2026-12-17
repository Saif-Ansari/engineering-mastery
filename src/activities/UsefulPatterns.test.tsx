import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, it, expect } from "vitest";
import { Timing, Memo } from "./UsefulPatterns";
afterEach(cleanup);
it("shows a trailing throttle and a debounce after silence", () => {
  render(<Timing />);
  expect(
    screen.getByText(/Debounce sends 1 request. Throttle sends 3/),
  ).toBeDefined();
  fireEvent.click(screen.getByText("150 ms"));
  expect(screen.getByText(/0, 150, 300, 450 ms/)).toBeDefined();
  fireEvent.click(screen.getByText("50 ms"));
  expect(
    screen.getByText(/Debounce sends 5 requests. Throttle sends 5/),
  ).toBeDefined();
});
it("reveals stale values after in-place mutation", () => {
  render(<Memo />);
  fireEvent.click(screen.getByText("Push into array"));
  expect(screen.getByText(/Stale result/)).toBeDefined();
  expect(screen.getAllByText("2")).toHaveLength(1);
  fireEvent.click(screen.getByText("Create new array"));
  expect(screen.getAllByText("2")).toHaveLength(2);
});
