import { it, expect } from "vitest";
import { screen, fireEvent, render } from "@testing-library/react";
import { GridLab } from "./GridLab";

it("adjusts the board across the two-column threshold", () => {
  render(<GridLab />);
  const grid = screen.getByText("Review").parentElement!;
  expect(grid.style.maxWidth).toBe("291px");
  fireEvent.click(screen.getByRole("button", { name: "292px" }));
  expect(grid.style.maxWidth).toBe("292px");
  expect(screen.getByRole("button", { pressed: true }).textContent).toBe(
    "292px",
  );
});
