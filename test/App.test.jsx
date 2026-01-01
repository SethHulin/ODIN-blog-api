import { describe, test, expect, vi } from "vitest";
import { screen } from "@testing-library/react";
import { renderAtRoute } from "./utils/testHelpers";

vi.mock("../src/api/index.js");

describe("App", () => {
  test("renders Header component", () => {
    renderAtRoute("/");

    expect(screen.getByRole("banner")).toBeInTheDocument();
  });
});

test("header shows login/register links when logged out", async () => {
  renderAtRoute("/");

  expect(
    await screen.findByRole("link", { name: /log in/i })
  ).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /register/i })).toBeInTheDocument();
});

test("header shows username and logout when logged in", async () => {
  localStorage.setItem("token", "fake-token");

  renderAtRoute("/");

  expect(
    await screen.findByRole("button", { name: /log out/i })
  ).toBeInTheDocument();
});
