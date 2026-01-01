export default function PostItem({ post }) {
  return (
    <article>
      <h2>{post.title}</h2>
      <p>{post.author.username}</p>
      <time dateTime={post.createdAt.toISOString()}>
        {post.createdAt.toLocaleDateString()}
      </time>
      <p>{post.content}</p>
    </article>
  );
}
