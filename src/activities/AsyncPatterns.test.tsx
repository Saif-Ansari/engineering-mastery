import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, it, expect } from "vitest";
import { Pool, SearchRace } from "./AsyncPatterns";
afterEach(cleanup);
it("reassigns jobs to free workers", () => {
  render(<Pool />);
  for (const [limit, total] of [
    [1, 1400],
    [2, 700],
    [3, 500],
    [6, 400],
  ]) {
    fireEvent.click(screen.getByText(limit + " at once"));
    expect(screen.getByText(total + " ms")).toBeDefined();
  }
});
it("rejects the stale update only with the guard", () => {
  render(<SearchRace />);
  fireEvent.click(screen.getByText("Deliver older response"));
  expect(screen.getByText("lo")).toBeDefined();
  fireEvent.click(screen.getByText("Ignore stale responses"));
  expect(screen.getByText("login")).toBeDefined();
});
