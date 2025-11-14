import { Link } from 'react-router-dom'
import './PostCard.css'

export function PostCard({ post }) {
  return (
    <article className="post-card">
      {post.cover_url && (
        <img src={post.cover_url} alt={post.title} loading="lazy" />
      )}
      <div className="post-card__body">
        <p className="post-card__date">
          {post.published_at
            ? new Date(post.published_at).toLocaleDateString()
            : '未发布'}
        </p>
        <h3>{post.title}</h3>
        <p className="post-card__excerpt">
          {post.content.slice(0, 120)}...
        </p>
        <Link to={`/posts/${post.id}`}>阅读更多 →</Link>
      </div>
    </article>
  )
}

