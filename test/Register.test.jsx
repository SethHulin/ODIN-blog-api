import { test, expect, vi } from "vitest";
import { screen } from "@testing-library/react";
import { renderAtRoute } from "./utils/testHelpers";
import userEvent from "@testing-library/user-event";
import { api } from "../src/api";

vi.mock("../src/api/index.js");

test("register page renders username/password form", async () => {
  renderAtRoute("/register");

  expect(screen.getByLabelText(/username/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /register/i })).toBeInTheDocument();
});

test("successful registration logs user in automatically", async () => {
  const user = userEvent.setup();
  api.auth.register.mockResolvedValue({ token: "new-user-token" });

  renderAtRoute("/register");

  await user.type(screen.getByLabelText(/username/i), "newuser");
  await user.type(screen.getByLabelText(/password/i), "password123");
  await user.click(screen.getByRole("button", { name: /register/i }));

  expect(
    await screen.findByRole("heading", { name: /home/i })
  ).toBeInTheDocument();
  expect(localStorage.getItem("token")).toBe("new-user-token");
});
