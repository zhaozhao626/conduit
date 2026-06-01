import { render, screen } from "@testing-library/react";
import ReadingCount from "../ReadingCount";

it("should render the ion-eye icon", () => {
  render(<ReadingCount slug="test-slug" />);
  expect(screen.getByRole("button").querySelector(".ion-eye")).toBeTruthy();
});

it("should display the reading count number", () => {
  render(<ReadingCount slug="test-slug" />);
  const button = screen.getByRole("button");
  expect(button.textContent).toMatch(/\(\s*\d+\s*\)/);
});

it("should have the correct CSS classes", () => {
  render(<ReadingCount slug="test-slug" />);
  const button = screen.getByRole("button");
  expect(button).toHaveClass("btn");
  expect(button).toHaveClass("btn-sm");
  expect(button).toHaveClass("btn-outline-primary");
  expect(button).toHaveClass("pull-xs-right");
  expect(button.querySelector(".counter")).toBeTruthy();
});
