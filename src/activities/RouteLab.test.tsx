import { expect, it, afterEach } from "vitest";
import {
  render,
  screen,
  fireEvent,
  cleanup,
  within,
} from "@testing-library/react";
import { RouteLab } from "./RouteLab";
afterEach(cleanup);
it.each([
  ["192.168.1.40", "Local network", 2],
  ["10.8.2.4", "Project tunnel", 3],
  ["10.9.1.5", "Private gateway", 2],
  ["203.0.113.9", "Home router", 1],
] as const)(
  "chooses the longest matching prefix for %s",
  (ip, winner, count) => {
    render(<RouteLab />);
    fireEvent.click(screen.getByRole("button", { name: ip }));
    const result = screen.getByRole("status");
    expect(result.textContent).toContain(winner + " wins");
    expect(within(result).getAllByRole("listitem")).toHaveLength(count);
  },
);
