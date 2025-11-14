import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { CommentList } from '../components/CommentList'
import './PostDetail.css'
import { addComment, getCommentsByPost, getPostById } from '../services'
import ReactMarkdown from 'react-markdown'

const emptyPost = { title: '', content: '', cover_url: '' }

export default function PostDetail() {
  const { id } = useParams()
  const queryClient = useQueryClient()
  const [message, setMessage] = useState('')
  const [form, setForm] = useState({ author_name: '', body: '' })

  const {
    data: postResult,
    isLoading: postLoading
  } = useQuery({
    queryKey: ['post', id],
    queryFn: () => getPostById(id)
  })

  const {
    data: commentResult,
    isLoading: commentLoading
  } = useQuery({
    queryKey: ['comments', id],
    queryFn: () => getCommentsByPost(id)
  })

  const mutation = useMutation({
    mutationFn: ({ postId, payload }) => addComment(postId, payload),
    onSuccess: ({ data, meta }) => {
      if (meta?.message) {
        setMessage(meta.message)
      } else {
        setMessage('评论已提交')
      }
      queryClient.setQueryData(['comments', id], (prev) => {
        const prevData = prev?.data ?? []
        return { ...(prev ?? {}), data: [...prevData, data] }
      })
      setForm({ author_name: '', body: '' })
    },
    onError: () => setMessage('提交评论失败，请稍后再试。')
  })

  async function handleSubmit(e) {
    e.preventDefault()
    if (!form.author_name || !form.body) return
    mutation.mutate({ postId: id, payload: form })
  }

  if (postLoading || commentLoading) {
    return <p>加载文章...</p>
  }

  const post = postResult?.data ?? emptyPost
  const comments = commentResult?.data ?? []

  if (!post?.id && !post.title) {
    return <p>文章不存在。</p>
  }

  return (
    <article className="post-detail">
      {(message || postResult?.meta?.message) && (
        <div className="post-detail__status">{message || postResult?.meta?.message}</div>
      )}
      <h1>{post.title}</h1>
      {post.cover_url && (
        <img src={post.cover_url} alt={post.title} className="post-detail__cover" />
      )}
      <p className="post-detail__meta">
        发布于 {post.published_at ? new Date(post.published_at).toLocaleString() : '未知时间'}
      </p>
      <div className="post-detail__content">
        <ReactMarkdown>{post.content}</ReactMarkdown>
      </div>

      <section className="post-detail__comments">
        <h2>评论</h2>
        <CommentList comments={comments} />

        <form onSubmit={handleSubmit} className="comment-form">
          <input
            type="text"
            placeholder="你的名字"
            value={form.author_name}
            onChange={(e) => setForm((prev) => ({ ...prev, author_name: e.target.value }))}
          />
          <textarea
            rows={4}
            placeholder="写下你的想法"
            value={form.body}
            onChange={(e) => setForm((prev) => ({ ...prev, body: e.target.value }))}
          />
          <button type="submit" disabled={mutation.isPending}>
            {mutation.isPending ? '提交中...' : '提交评论'}
          </button>
        </form>
      </section>
    </article>
  )
}