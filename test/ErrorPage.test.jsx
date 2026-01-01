import { test, expect, vi } from "vitest";
import { screen } from "@testing-library/react";
import { renderAtRoute } from "./utils/testHelpers";

vi.mock("../src/api/index.js");

test("404 page displays for invalid routes", async () => {
  renderAtRoute("/some/invalid/route");

  expect(await screen.findByText(/not found/i)).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /home/i })).toBeInTheDocument();
});
