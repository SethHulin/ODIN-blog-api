import { test, expect, vi } from "vitest";
import { screen } from "@testing-library/react";
import { renderAtRoute } from "./utils/testHelpers";
import { api, mockPosts } from "../src/api";
import userEvent from "@testing-library/user-event";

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

test("submitting comment calls API and adds to list", async () => {
  const user = userEvent.setup();
  localStorage.setItem("token", "fake-token");
  api.posts.getById.mockResolvedValue(mockPosts[0]);
  api.comments.create.mockResolvedValue({
    id: 99,
    content: "My new comment",
    createdAt: new Date(),
    author: { username: "testuser" },
    authorId: 1,
  });

  renderAtRoute("/posts/1");

  await user.type(
    await screen.findByLabelText(/add a comment/i),
    "My new comment"
  );
  await user.click(screen.getByRole("button", { name: /submit/i }));

  expect(api.comments.create).toHaveBeenCalledWith("1", {
    content: "My new comment",
  });
  expect(await screen.findByText(/my new comment/i)).toBeInTheDocument();
});

test("comment form clears after successful submission", async () => {
  const user = userEvent.setup();
  localStorage.setItem("token", "fake-token");
  api.posts.getById.mockResolvedValue(mockPosts[0]);
  api.comments.create.mockResolvedValue({
    id: 99,
    content: "My new comment",
    createdAt: new Date(),
    author: { username: "testuser" },
    authorId: 1,
  });

  renderAtRoute("/posts/1");

  const textarea = await screen.findByLabelText(/add a comment/i);
  await user.type(textarea, "My new comment");
  await user.click(screen.getByRole("button", { name: /submit/i }));

  await screen.findByText(/my new comment/i);
  expect(screen.getByLabelText(/add a comment/i)).toHaveValue("");
});
