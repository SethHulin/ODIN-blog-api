import { test, expect, vi } from "vitest";
import { screen } from "@testing-library/react";
import { renderAtRoute } from "./utils/testHelpers";

vi.mock("../src/api/index.js");

test("unauthenticated users can view home page", async () => {
  renderAtRoute("/");

  expect(
    await screen.findByRole("heading", { name: /home/i })
  ).toBeInTheDocument();
});

test("home page displays list of published posts", async () => {
  renderAtRoute("/");

  expect(
    await screen.findByRole("heading", { name: /first post/i })
  ).toBeInTheDocument();
  expect(
    await screen.findByRole("heading", { name: /second post/i })
  ).toBeInTheDocument();
});
