import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { AwaitTrace, Combinators, Recovery } from "./Promises";
afterEach(cleanup);
function click(name: string) {
  fireEvent.click(screen.getByRole("button", { name }));
}

it("distinguishes first settlement from first success and lets both requests finish", async () => {
  render(<Combinators />);
  click("Reject B");
  expect(await screen.findAllByText("Rejected · B failed")).toHaveLength(2);
  expect(screen.getAllByText("Pending")).toHaveLength(2);
  click("Fulfill A");
  await screen.findByText('Fulfilled · "A"');
  await screen.findByText(/"status":"fulfilled".*"status":"rejected"/);
  click("Reset");
  expect(screen.getAllByText("Pending")).toHaveLength(4);
});
it("keeps input order for all and aggregates failures for any", async () => {
  render(<Combinators />);
  click("Fulfill B");
  await screen.findAllByText('Fulfilled · "B"');
  click("Fulfill A");
  await screen.findByText('Fulfilled · ["A","B"]');
  click("Reset");
  click("Reject A");
  click("Reject B");
  await screen.findByText("Rejected · AggregateError");
});
it("compares returning a fallback, returning nothing and rethrowing", async () => {
  render(<Recovery />);
  click("Use cached data");
  await screen.findByText(/runs with cached board/);
  click("Log only");
  await screen.findByText(/runs with undefined/);
  click("Throw again");
  await screen.findByText(/Rejected with Offline/);
});
it("resumes after the caller and can rewind", () => {
  render(<AwaitTrace />);
  for (let i = 0; i < 6; i++) click("Next step");
  expect(screen.getByText("before start after resume")).toBeDefined();
  click("Back");
  expect(screen.getByText("before start after")).toBeDefined();
  click("Next step");
  click("Replay");
  expect(screen.getByText("0/6")).toBeDefined();
});
