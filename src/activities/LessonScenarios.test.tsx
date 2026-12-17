import { afterEach, it, expect } from "vitest";
import { cleanup, screen, fireEvent, render } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { App } from "../App";
afterEach(() => {
  cleanup();
  localStorage.clear();
});
it.each([
  [
    "frontend-system-design/reliability-ui-states-and-monitoring/retry",
    "Reply lost",
    "Save unconfirmed",
  ],
  [
    "react/concurrent-rendering/choose",
    "Too many requests",
    "Control when requests start.",
  ],
  [
    "frontend-system-design/testing-and-delivery/journeys",
    "Title lost on refresh",
    "Read back the saved record.",
  ],
])("checks and resets the example on %s", async (route, action, answer) => {
  render(
    <MemoryRouter initialEntries={["/library/" + route]}>
      <App />
    </MemoryRouter>,
  );
  fireEvent.click(await screen.findByRole("button", { name: action }));
  expect(screen.getByText(answer)).toBeDefined();
  fireEvent.click(screen.getByRole("button", { name: "Reset" }));
  expect(screen.queryByText(answer)).toBeNull();
});
