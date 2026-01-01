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

      return res.json();
    },
    getById: async (id) => {
      const res = await fetch(`${API_BASE}/posts/${id}`);

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to fetch post");
      }

      return res.json();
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

      return res.json();
    },
  },
};
