import { render, screen } from "@testing-library/react";
import About from "./About";
import { test, expect } from "vitest";
import "@testing-library/jest-dom";

test("renders about page", () => {
  render(<About />);

  expect(screen.getByText("About the website")).toBeInTheDocument();
});