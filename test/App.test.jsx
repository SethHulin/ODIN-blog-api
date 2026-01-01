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
