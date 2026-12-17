import { afterEach, it, expect } from "vitest";
import { cleanup, screen, fireEvent, render } from "@testing-library/react";
import { SearchLab } from "./SearchLab";
afterEach(cleanup);
function click(name: string) {
  fireEvent.click(screen.getByRole("button", { name }));
}
it.each([
  [18, 4],
  [16, 4],
  [31, 7],
])("finds the insertion point for %i", (target, index) => {
  render(<SearchLab />);
  click("Find " + target);
  for (let i = 0; i < 3; i++) click("Narrow range");
  expect(screen.getByRole("status").textContent).toContain(
    "Insert at index " + index,
  );
  expect(screen.getByText("Narrow range").hasAttribute("disabled")).toBe(true);
  click("Reset");
  expect(screen.getByText("Narrow range").hasAttribute("disabled")).toBe(false);
});
