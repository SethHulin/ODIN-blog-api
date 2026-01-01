import { useState, useEffect } from "react";
import { api } from "../../api";
import PostItem from "../PostItem/PostItem";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchPosts() {
      try {
        const data = await api.posts.getAll();
        const published = data
          .filter((post) => post.isPublished)
          .sort((a, b) => b.createdAt - a.createdAt);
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
            <PostItem post={post} />
          </li>
        ))}
      </ul>
    </main>
  );
}
