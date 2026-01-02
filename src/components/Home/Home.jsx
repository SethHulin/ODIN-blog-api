import { useState, useEffect } from "react";
import { api } from "../../api";
import PostItem from "../PostItem/PostItem";
import styles from "./Home.module.css";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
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
      } finally {
        setLoading(false);
      }
    }

    fetchPosts();
  }, []);

  if (loading) return <p className={styles.loading}>Loading...</p>;
  if (error) return <p className={styles.error}>Error: {error}</p>;

  return (
    <div>
      <h1 className={styles.title}>Home</h1>
      {posts.length === 0 ? (
        <p className={styles.empty}>No posts yet</p>
      ) : (
        <ul className={styles.list}>
          {posts.map((post) => (
            <li key={post.id}>
              <PostItem post={post} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
