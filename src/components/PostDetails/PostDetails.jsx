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

  async function handleCreateComment(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const content = formData.get("content");

    try {
      const newComment = await api.comments.create(id, { content });
      setPost({
        ...post,
        comments: [...post.comments, newComment],
      });
      e.target.reset();
    } catch (err) {
      setError(err.message);
    }
  }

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
        {token ? (
          <CommentForm onSubmit={handleCreateComment} />
        ) : (
          <Link to="/login">Log in to comment</Link>
        )}
        {post.comments.map((comment) => (
          <Comment key={comment.id} comment={comment} />
        ))}
      </section>
    </div>
  );
}
