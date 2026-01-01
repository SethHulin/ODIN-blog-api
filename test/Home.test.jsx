import { test, expect, vi } from "vitest";
import { screen } from "@testing-library/react";
import { renderAtRoute } from "./utils/testHelpers";
import userEvent from "@testing-library/user-event";
import { api } from "../src/api";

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

test("posts show title, author, date, excerpt", async () => {
  renderAtRoute("/");

  const article = (await screen.findAllByRole("article"))[0];

  expect(article).toHaveTextContent(/second post/i);
  expect(article).toHaveTextContent(/author1/i);
  expect(article).toHaveTextContent(/2024/);
  expect(article).toHaveTextContent(/content of second post/i);
});

test("posts are sorted newest to oldest", async () => {
  renderAtRoute("/");

  const articles = await screen.findAllByRole("article");

  expect(articles[0]).toHaveTextContent(/second post/i);
  expect(articles[1]).toHaveTextContent(/first post/i);
});

test("clicking read more navigates to post detail", async () => {
  const user = userEvent.setup();
  renderAtRoute("/");

  const links = await screen.findAllByRole("link", { name: /read more/i });
  await user.click(links[0]);

  expect(
    screen.queryByRole("heading", { name: /home/i })
  ).not.toBeInTheDocument();
});

test("loading state displays while fetching posts", async () => {
  renderAtRoute("/");

  expect(screen.getByText(/loading/i)).toBeInTheDocument();
  await screen.findByRole("heading", { name: /home/i });
});

test("error state displays on fetch failure", async () => {
  api.posts.getAll.mockRejectedValueOnce(new Error("Failed to fetch posts"));

  renderAtRoute("/");

  expect(await screen.findByText(/failed to fetch posts/i)).toBeInTheDocument();
});

test("empty state when no posts exist", async () => {
  api.posts.getAll.mockResolvedValueOnce([]);

  renderAtRoute("/");

  expect(await screen.findByText(/no posts yet/i)).toBeInTheDocument();
});
