import { test, expect, vi } from "vitest";
import { screen } from "@testing-library/react";
import { renderAtRoute } from "./utils/testHelpers";
import userEvent from "@testing-library/user-event";
import { api } from "../src/api";

vi.mock("../src/api/index.js");

test("login page renders username/password form", async () => {
  renderAtRoute("/login");

  expect(screen.getByLabelText(/username/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /log in/i })).toBeInTheDocument();
});

test("successful login stores token and redirects to home", async () => {
  const user = userEvent.setup();
  api.auth.login.mockResolvedValue({ token: "fake-token" });

  renderAtRoute("/login");

  await user.type(screen.getByLabelText(/username/i), "testuser");
  await user.type(screen.getByLabelText(/password/i), "password123");
  await user.click(screen.getByRole("button", { name: /log in/i }));

  expect(
    await screen.findByRole("heading", { name: /home/i })
  ).toBeInTheDocument();
  expect(localStorage.getItem("token")).toBe("fake-token");
});

test("invalid credentials displays error message", async () => {
  const user = userEvent.setup();
  api.auth.login.mockRejectedValue(new Error("Invalid credentials"));

  renderAtRoute("/login");

  await user.type(screen.getByLabelText(/username/i), "testuser");
  await user.type(screen.getByLabelText(/password/i), "wrongpassword");
  await user.click(screen.getByRole("button", { name: /log in/i }));

  expect(await screen.findByText(/invalid credentials/i)).toBeInTheDocument();
});
