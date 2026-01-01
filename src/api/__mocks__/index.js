import { vi } from "vitest";

export const mockPosts = [
  {
    id: 1,
    title: "First Post",
    content: "Content of first post",
    isPublished: true,
    createdAt: new Date(2024, 0, 15),
    author: { username: "author1" },
    authorId: 1,
    comments: [
      {
        id: 1,
        content: "Great post!",
        createdAt: new Date(2024, 0, 16),
        author: { username: "commenter1" },
        authorId: 2,
      },
    ],
  },
  {
    id: 2,
    title: "Second Post",
    content: "Content of second post",
    isPublished: true,
    createdAt: new Date(2024, 0, 20),
    author: { username: "author1" },
    authorId: 1,
    comments: [],
  },
];

export const api = {
  auth: {
    login: vi.fn(),
    register: vi.fn(),
  },
  posts: {
    getAll: vi.fn(() => Promise.resolve(mockPosts)),
    getById: vi.fn(),
  },
  comments: {
    create: vi.fn(),
  },
};
