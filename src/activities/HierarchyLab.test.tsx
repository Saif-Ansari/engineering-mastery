import { expect, it } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { HierarchyLab } from "./HierarchyLab";

it("changes the emphasis while retaining the same review details", () => {
  render(<HierarchyLab />);
  const card = screen.getByRole("status");
  for (const [name, heading] of [
    ["Task first", "Review checkout"],
    ["Project first", "Storefront"],
  ]) {
    fireEvent.click(screen.getByRole("button", { name }));
    expect(screen.getByRole("button", { pressed: true }).textContent).toBe(
      name,
    );
    expect(card.querySelector("strong")?.textContent).toBe(heading);
    for (const detail of [
      "Storefront",
      "Review checkout",
      "Due in 1 hour",
      "Review now",
      "View history",
    ])
      expect(card.textContent).toContain(detail);
  }
});
