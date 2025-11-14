import './CommentList.css'

export function CommentList({ comments }) {
  if (!comments?.length) {
    return <p className="comment-list__empty">暂无评论，快来抢沙发！</p>
  }

  return (
    <ul className="comment-list">
      {comments.map((comment) => (
        <li key={comment.id}>
          <div className="comment-list__header">
            <strong>{comment.author_name}</strong>
            <span>
              {comment.created_at
                ? new Date(comment.created_at).toLocaleString()
                : ''}
            </span>
          </div>
          <p>{comment.body}</p>
        </li>
      ))}
    </ul>
  )
}

