const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:3000";

export const api = {
  auth: {
    login: async (username, password) => {
      const res = await fetch(`${API_BASE}/tokens`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Login failed");
      }

      return res.json();
    },
    register: async (username, password) => {
      const res = await fetch(`${API_BASE}/users`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Registration failed");
      }

      return res.json();
    },
  },
  posts: {
    getAll: async () => {
      const res = await fetch(`${API_BASE}/posts`);

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to fetch posts");
      }

      const data = await res.json();
      return data.posts.map((post) => ({
        ...post,
        createdAt: new Date(post.createdAt),
      }));
    },
    getById: async (id) => {
      const res = await fetch(`${API_BASE}/posts/${id}`);

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to fetch post");
      }

      const data = await res.json();
      return {
        ...data.post,
        createdAt: new Date(data.post.createdAt),
        comments: data.post.comments.map((comment) => ({
          ...comment,
          createdAt: new Date(comment.createdAt),
        })),
      };
    },
  },
  comments: {
    create: async (postId, content) => {
      const res = await fetch(`${API_BASE}/posts/${postId}/comments`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify(content),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to create comment");
      }

      const data = await res.json();
      return {
        ...data.comment,
        createdAt: new Date(data.comment.createdAt),
      };
    },
  },
};
