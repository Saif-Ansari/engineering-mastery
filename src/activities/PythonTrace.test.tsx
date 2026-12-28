import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { PythonTrace } from "./PythonTrace";
afterEach(cleanup);

it("counts two server errors, prints after the loop and rewinds", () => {
  render(<PythonTrace />);
  const next = screen.getByRole("button", { name: "Next step" });
  const live = () => screen.getByText(/Simulated run/).parentElement!;
  for (let i = 0; i < 7; i++) fireEvent.click(next);
  expect(live().textContent).toContain("status 503 · failed 2");
  expect(live().querySelector("strong")?.textContent).toBe("—");
  fireEvent.click(next);
  fireEvent.click(next);
  expect(live().querySelector("strong")?.textContent).toBe(
    "Checked 5 responses\nServer errors: 2",
  );
  fireEvent.click(screen.getByRole("button", { name: "Back" }));
  expect(live().querySelector("strong")?.textContent).toBe(
    "Checked 5 responses",
  );
  fireEvent.click(next);
  fireEvent.click(screen.getByRole("button", { name: "Replay" }));
  expect(screen.getByText("0/9")).toBeDefined();
});
