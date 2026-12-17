import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { KeyExperiment } from "./ReactRendering";

afterEach(cleanup);

it("keeps local state with the task or the slot according to the key", () => {
  render(<KeyExperiment />);
  const ids = within(screen.getByRole("group", { name: "Task ID" }));
  const indexes = within(screen.getByRole("group", { name: "Array index" }));
  for (const list of [ids, indexes])
    fireEvent.click(list.getByText("Fix login"));
  fireEvent.click(screen.getByText("Reverse rows"));
  expect(ids.getByRole("button", { pressed: true }).textContent).toContain(
    "Fix login",
  );
  expect(indexes.getByRole("button", { pressed: true }).textContent).toContain(
    "Test search",
  );
  fireEvent.click(screen.getByText("Reset"));
  expect(screen.queryAllByRole("button", { pressed: true })).toHaveLength(0);
  expect(
    within(screen.getByRole("group", { name: "Task ID" })).getAllByRole(
      "button",
    )[0].textContent,
  ).toBe("Fix login");
});
