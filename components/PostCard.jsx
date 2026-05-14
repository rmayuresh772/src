import { Link } from "react-router-dom";

function PostCard({ post }) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "16px",
        marginBottom: "16px",
        borderRadius: "8px",
      }}
    >
      <h2>{post.title}</h2>

      <p>{post.body.slice(0, 80)}...</p>

      <Link to={`/posts/${post.id}`}>Read More</Link>
    </div>
  );
}

export default PostCard;