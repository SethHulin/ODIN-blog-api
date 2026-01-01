import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { api } from "../../api";
import { useAuth } from "../../hooks/useAuth";
import Comment from "../Comment/Comment";
import CommentForm from "../CommentForm/CommentForm";

export default function PostDetails() {
  const { id } = useParams();
  const { token } = useAuth();
  const [post, setPost] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchPost() {
      try {
        setPost(await api.posts.getById(id));
      } catch (err) {
        setError(err.message);
      }
    }

    fetchPost();
  }, [id]);

  if (error) return <p>Error: {error}</p>;
  if (!post) return <p>Loading...</p>;

  return (
    <div>
      <article>
        <h1>{post.title}</h1>
        <p>{post.author.username}</p>
        <time dateTime={post.createdAt.toISOString()}>
          {post.createdAt.toLocaleDateString()}
        </time>
        <p>{post.content}</p>
      </article>
      <section aria-label="Comments">
        <h2>Comments</h2>
        {token ? <CommentForm /> : <Link to="/login">Log in to comment</Link>}
        {post.comments.map((comment) => (
          <Comment key={comment.id} comment={comment} />
        ))}
      </section>
    </div>
  );
}
