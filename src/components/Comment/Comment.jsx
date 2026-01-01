export default function Comment({ comment }) {
  return (
    <article>
      <p>{comment.author.username}</p>
      <time dateTime={comment.createdAt.toISOString()}>
        {comment.createdAt.toLocaleDateString()}
      </time>
      <p>{comment.content}</p>
    </article>
  );
}
