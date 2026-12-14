import { useParams, Link } from "react-router-dom";
import posts from "../data/post";

function Article() {
  const { id } = useParams();

  const post = posts.find((item) => item.id === id);

  if (!post) {
    return <h2>Article not found!</h2>;
  }

  return (
    <article className="article-page">
      <Link to="/">← Back to Home</Link>

      <h1>{post.title}</h1>

      <p>By {post.author} · {post.createdAt}</p>

      <div className="tags">
        {post.tags.map((tag) => (
          <span key={tag}>#{tag}</span>
        ))}
      </div>

      <hr />

      <div className="article-content">
        {post.content.split("\n\n").map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
}

export default Article;