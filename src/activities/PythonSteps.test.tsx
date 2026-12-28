import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { PythonSteps } from "./PythonSteps";
afterEach(cleanup);

it("steps through the supplied run, shows values and output, and rewinds", () => {
  render(
    <PythonSteps
      lines={['raw = "48"', "n = int(raw)", "print(n + 1)"]}
      steps={[
        { line: -1, why: "Predict the output." },
        { line: 0, values: "raw '48'", why: "raw holds text." },
        { line: 1, values: "raw '48' · n 48", why: "int makes a number." },
        { line: 2, values: "raw '48' · n 48", output: "49", why: "Printed." },
      ]}
    />,
  );
  const next = screen.getByRole("button", { name: "Next step" });
  const live = () => screen.getByText(/Simulated run/).parentElement!;
  expect(live().textContent).toContain("Predict the output.");
  fireEvent.click(next);
  fireEvent.click(next);
  expect(live().textContent).toContain("raw '48' · n 48");
  expect(live().querySelector("strong")?.textContent).toBe("—");
  expect(document.querySelector(".lit")?.textContent).toBe("n = int(raw)\n");
  fireEvent.click(next);
  expect(live().querySelector("strong")?.textContent).toBe("49");
  fireEvent.click(screen.getByRole("button", { name: "Back" }));
  expect(screen.getByText("2/3")).toBeDefined();
  fireEvent.click(next);
  fireEvent.click(screen.getByRole("button", { name: "Replay" }));
  expect(screen.getByText("0/3")).toBeDefined();
  expect(screen.getByText("Read all 3 steps")).toBeDefined();
});
