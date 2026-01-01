import { test, expect, vi } from "vitest";
import { screen } from "@testing-library/react";
import { renderAtRoute } from "./utils/testHelpers";

vi.mock("../src/api/index.js");

test("login page renders username/password form", async () => {
  renderAtRoute("/login");

  expect(screen.getByLabelText(/username/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /log in/i })).toBeInTheDocument();
});
