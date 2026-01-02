import styles from "./Comment.module.css";

export default function Comment({ comment }) {
  return (
    <article className={styles.comment}>
      <div className={styles.header}>
        <span className={styles.author}>{comment.author.username}</span>
        <time className={styles.date} dateTime={comment.createdAt.toISOString()}>
          {comment.createdAt.toLocaleDateString()}
        </time>
      </div>
      <p>{comment.content}</p>
    </article>
  );
}
