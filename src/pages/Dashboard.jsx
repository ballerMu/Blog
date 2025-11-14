import { useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { mockPosts } from '../lib/mockData'
import './Dashboard.css'
import { createPost } from '../services'
import { useAuth } from '../contexts/AuthContext'

export default function Dashboard() {
  const { user, signIn, signOut, isMock } = useAuth()
  const queryClient = useQueryClient()
  const [form, setForm] = useState({
    title: '',
    cover_url: '',
    content: ''
  })
  const [preview, setPreview] = useState(mockPosts.slice(0, 1))
  const [notice, setNotice] = useState('')
  const [email, setEmail] = useState('')

  const mutation = useMutation({
    mutationFn: (payload) => createPost(payload),
    onSuccess: ({ data, meta }) => {
      if (meta?.message) {
        setNotice(meta.message)
      } else {
        setNotice('文章已创建，可前往首页查看。')
      }
      setPreview((prev) => [data, ...prev])
      queryClient.invalidateQueries({ queryKey: ['posts'] })
      setForm({ title: '', cover_url: '', content: '' })
    },
    onError: () => setNotice('新增文章失败')
  })

  async function handleSubmit(e) {
    e.preventDefault()
    if (!form.title || !form.content) {
      setNotice('请填写标题与正文')
      return
    }
    const payload = {
      ...form,
      author_id: user?.id ?? null,
      published_at: new Date().toISOString()
    }
    mutation.mutate(payload)
  }

  async function handleLogin(e) {
    e.preventDefault()
    if (!email) return
    const { error, mock } = await signIn(email)
    if (error) {
      setNotice(error.message)
    } else if (mock) {
      setNotice('当前使用本地模拟登录。')
    } else {
      setNotice('登录邮件已发送，请查收 Supabase Magic Link。')
    }
  }

  return (
    <section className="dashboard">
      <h1>后台投稿</h1>
      <p>此处演示如何通过 Supabase 写入 `posts`。接入 Auth 后可限制只有作者可访问。</p>

      {notice && <div className="dashboard__status">{notice}</div>}

      {!user ? (
        <form className="dashboard__form" onSubmit={handleLogin}>
          <label>
            登录邮箱
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
          <button type="submit">获取登录链接</button>
          <small>未配置 Supabase 时会自动使用本地 mock 用户。</small>
        </form>
      ) : (
        <div className="dashboard__auth">
          <p>
            当前登录：{user.email ?? user.display_name}{' '}
            {isMock && <span className="tag">Mock</span>}
          </p>
          <button type="button" onClick={signOut}>
            退出登录
          </button>
        </div>
      )}

      {user && (
        <form className="dashboard__form" onSubmit={handleSubmit}>
          <label>
            标题
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
              placeholder="请输入文章标题"
            />
          </label>
          <label>
            封面地址
            <input
              type="url"
              value={form.cover_url}
              onChange={(e) => setForm((prev) => ({ ...prev, cover_url: e.target.value }))}
              placeholder="https://..."
            />
          </label>
          <label>
            正文
            <textarea
              rows={6}
              value={form.content}
              onChange={(e) => setForm((prev) => ({ ...prev, content: e.target.value }))}
              placeholder="支持 Markdown，可自由扩展"
            />
          </label>
          <button type="submit" disabled={mutation.isPending}>
            {mutation.isPending ? '发布中...' : '发布文章'}
          </button>
        </form>
      )}

      <section className="dashboard__preview">
        <h2>最近草稿 / 示例数据</h2>
        <ul>
          {preview.map((post) => (
            <li key={post.id}>
              <strong>{post.title}</strong>
              <span>
                {post.published_at
                  ? new Date(post.published_at).toLocaleDateString()
                  : '新草稿'}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </section>
  )
}

