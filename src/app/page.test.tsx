import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import Home from "./page";

test("the home page shows the name of the app", () => {
  render(<Home />);

  const heading = screen.getByRole("heading", { level: 1 });

  expect(heading.textContent).toBe("Paramedic Learnings");
});
