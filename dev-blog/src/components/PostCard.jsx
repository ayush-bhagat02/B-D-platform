import { Link } from "react-router-dom";

function PostCard({ item }) {
  return (
    <article className="post-card">
      <div className="post-meta">
        <span>{item.author}</span>
        <span>{item.createdAt}</span>
      </div>

      <Link to={`/post/${item.id}`} className="post-title">
        <h2>{item.title}</h2>
      </Link>

      <p className="post-excerpt">{item.excerpt}</p>

      <div className="tags">
        {item.tags.map((tag) => (
          <span key={tag}>#{tag}</span>
        ))}
      </div>

      <div className="post-footer">
        <span>❤️ {item.likes}</span>
        <span>💬 {item.comments.length}</span>

        <Link to={`/post/${item.id}`}>
          Read article →
        </Link>
      </div>
    </article>
  );
}

export default PostCard;