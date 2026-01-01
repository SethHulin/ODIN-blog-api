import { useState, useEffect } from "react";
import { api } from "../../api";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchPosts() {
      try {
        const data = await api.posts.getAll();
        const published = data.filter((post) => post.isPublished);
        setPosts(published);
      } catch (err) {
        setError(err.message);
      }
    }

    fetchPosts();
  }, []);

  if (error) return <p>Error: {error}</p>;

  return (
    <main>
      <h1>Home</h1>
      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            <h2>{post.title}</h2>
          </li>
        ))}
      </ul>
    </main>
  );
}
