import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, expect, it } from "vitest";
import { App } from "./App";

afterEach(cleanup);

it.each([
  ["/", "Engineering Mastery"],
  ["/missing", "Page not found"],
])("renders %s", (path, name) => {
  render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>);
  expect(screen.getByRole("heading", { level: 1, name })).toBeDefined();
});
