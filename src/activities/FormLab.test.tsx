import { it, expect } from "vitest";
import { screen, fireEvent, render } from "@testing-library/react";
import { FormLab } from "./FormLab";

it("previews enabled fields and clears outdated results on edit", () => {
  render(<FormLab />);
  const preview = screen.getByRole("button", { name: "Preview fields" });
  const output = screen.getByRole("status");
  fireEvent.click(preview);
  expect(output.textContent).toBe('title = "Review checkout"');
  fireEvent.click(screen.getByLabelText("Remind me"));
  expect(output.textContent).not.toContain("title =");
  fireEvent.click(preview);
  expect(output.textContent).toContain('remind = "yes"');
  fireEvent.change(screen.getByLabelText("Task title (required)"), {
    target: { value: "" },
  });
  fireEvent.click(preview);
  expect(output.textContent).not.toContain("title =");
});
