import { Link } from "react-router-dom";
import styles from "./PostItem.module.css";

export default function PostItem({ post }) {
  return (
    <article className={styles.card}>
      <h2 className={styles.title}>{post.title}</h2>
      <div className={styles.meta}>
        <span>{post.author.username}</span>
        <time dateTime={post.createdAt.toISOString()}>
          {post.createdAt.toLocaleDateString()}
        </time>
      </div>
      <Link to={`/posts/${post.id}`} className={styles.link}>
        Read More
      </Link>
    </article>
  );
}
