import { render, screen } from "@testing-library/react";
import Contact from "./Contact";
import { test, expect } from "vitest";
import "@testing-library/jest-dom";

test("renders contact page", () => {
  render(<Contact />);

  expect(screen.getByText("Contact details")).toBeInTheDocument();
});