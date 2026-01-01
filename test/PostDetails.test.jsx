import { test, expect, vi } from "vitest";
import { screen } from "@testing-library/react";
import { renderAtRoute } from "./utils/testHelpers";
import { api, mockPosts } from "../src/api";

vi.mock("../src/api/index.js");

test("post detail page displays full post content", async () => {
  api.posts.getById.mockResolvedValue(mockPosts[0]);

  renderAtRoute("/posts/1");

  expect(
    await screen.findByRole("heading", { name: /first post/i })
  ).toBeInTheDocument();
  expect(await screen.findByText(/content of first post/i)).toBeInTheDocument();
  expect(await screen.findByText(/author1/i)).toBeInTheDocument();
});

test("post detail page displays list of comments", async () => {
  api.posts.getById.mockResolvedValue(mockPosts[0]);

  renderAtRoute("/posts/1");

  expect(await screen.findByText(/great post!/i)).toBeInTheDocument();
});

test("comments show author, date, content", async () => {
  api.posts.getById.mockResolvedValue(mockPosts[0]);

  renderAtRoute("/posts/1");

  const commentSection = await screen.findByRole("region", {
    name: /comments/i,
  });

  expect(commentSection).toHaveTextContent(/commenter1/i);
  expect(commentSection).toHaveTextContent(/2024/);
  expect(commentSection).toHaveTextContent(/great post!/i);
});

test("comment form appears for authenticated users", async () => {
  localStorage.setItem("token", "fake-token");
  api.posts.getById.mockResolvedValue(mockPosts[0]);

  renderAtRoute("/posts/1");

  expect(await screen.findByLabelText(/add a comment/i)).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /submit/i })).toBeInTheDocument();
});

test("login to comment message for unauthenticated users", async () => {
  api.posts.getById.mockResolvedValue(mockPosts[0]);

  renderAtRoute("/posts/1");

  expect(
    await screen.findByRole("link", { name: /log in to comment/i })
  ).toBeInTheDocument();
});
