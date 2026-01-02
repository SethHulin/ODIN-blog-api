import styles from "./CommentForm.module.css";

export default function CommentForm({ onSubmit }) {
  return (
    <form onSubmit={onSubmit} className={styles.form}>
      <div className={styles.field}>
        <label htmlFor="comment">Add a comment:</label>
        <textarea
          id="comment"
          name="content"
          required
          className={styles.textarea}
        ></textarea>
      </div>
      <button type="submit" className={styles.button}>
        Submit
      </button>
    </form>
  );
}
