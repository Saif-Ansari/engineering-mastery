import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, it, expect } from "vitest";
import { Retainers, Cache } from "./Memory";
afterEach(cleanup);
it("requires both retaining paths to disappear", () => {
  render(<Retainers />);
  fireEvent.click(screen.getByText("Remove listener"));
  expect(screen.getByText("Still reachable")).toBeDefined();
  fireEvent.click(screen.getByText("Clear cache"));
  expect(screen.getByText("Eligible for collection")).toBeDefined();
  fireEvent.click(screen.getByText("Reset"));
  expect(screen.getByText("Still reachable")).toBeDefined();
});
it("promotes hits and evicts the least recent key on a miss", () => {
  render(<Cache />);
  fireEvent.click(screen.getByText("Read A"));
  fireEvent.click(screen.getByText("Read D"));
  expect(screen.getByText("C → A → D")).toBeDefined();
  expect(screen.getByText(/evicted B/)).toBeDefined();
});
