import { render, screen } from "@testing-library/react";
import Home from "./Home";
import { test, expect } from "vitest";
import "@testing-library/jest-dom";

test("renders home page", () => {
  render(<Home />);

  expect(screen.getByText("Home Page")).toBeInTheDocument();
});