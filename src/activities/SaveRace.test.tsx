import { afterEach, it, expect } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { SaveRace } from "./SaveRace";
afterEach(cleanup);
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }));
it.each([
  ["A", "B", "mobile", "guest"],
  ["B", "A", "guest", "mobile"],
])(
  "compares protected and unprotected saves with %s first",
  (first, last, kept, lost) => {
    render(<SaveRace />);
    const output = screen.getByRole("status");
    click("Save " + first);
    click("Save " + last);
    expect(output.textContent).toContain("v8 · Review " + kept);
    expect(output.textContent).toContain("Conflict");
    click("Version check on");
    expect(output.textContent).toContain("v7");
    click("Save " + first);
    click("Save " + last);
    expect(output.textContent).toContain("v9 · Review " + lost);
    click("Reset");
    expect(output.textContent).toContain("v7");
  },
);
