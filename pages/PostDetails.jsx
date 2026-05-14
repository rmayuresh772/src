import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import Loader from "../components/Loader";

function PostDetails() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [post, setPost] = useState(null);
  const [author, setAuthor] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchPostAndAuthor() {
      try {
        setLoading(true);

        // Fetch post first
        const postResponse = await fetch(
          `https://jsonplaceholder.typicode.com/posts/${id}`
        );

        // Invalid post
        if (!postResponse.ok) {
          navigate("/404");
          return;
        }

        const postData = await postResponse.json();

        // Fetch post + user in parallel
        const [finalPost, userData] = await Promise.all([
          Promise.resolve(postData),

          fetch(
            `https://jsonplaceholder.typicode.com/users/${postData.userId}`
          ).then((res) => res.json()),
        ]);

        setPost(finalPost);
        setAuthor(userData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchPostAndAuthor();
  }, [id, navigate]);

  if (loading) return <Loader />;

  if (error) return <h2>{error}</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <button onClick={() => navigate("/")}>← Back</button>

      <h1>{post.title}</h1>

      <p>{post.body}</p>

      <hr />

      <h3>Author Details</h3>

      <p>
        <strong>Name:</strong> {author.name}
      </p>

      <p>
        <strong>Email:</strong> {author.email}
      </p>
    </div>
  );
}

export default PostDetails;