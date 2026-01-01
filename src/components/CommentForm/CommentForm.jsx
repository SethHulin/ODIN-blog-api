export default function CommentForm({ onSubmit }) {
  return (
    <form onSubmit={onSubmit}>
      <div>
        <label htmlFor="comment">Add a comment:</label>
        <textarea id="comment" name="content" required></textarea>
      </div>
      <button type="submit">Submit</button>
    </form>
  );
}
