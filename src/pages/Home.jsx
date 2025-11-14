import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { PostCard } from '../components/PostCard'
import './Home.css'
import { getPosts } from '../services'

export default function Home() {
  const { data, isLoading } = useQuery({
    queryKey: ['posts'],
    queryFn: getPosts
  })

  const posts = data?.data ?? []
  const info = data?.meta?.message ?? ''

  return (
    <section className="home">
      <div className="home__hero">
        <p className="eyebrow">Supabase × Netlify × React</p>
        <h1>个人博客系统</h1>
        <p>展示文章、评论与后台编辑的三页面示例站点。</p>
        <div className="home__hero-actions">
          <a href="#latest" className="btn btn--primary">
            浏览最新文章
          </a>
          <Link to="/dashboard" className="btn btn--ghost">
            立即撰写
          </Link>
        </div>
      </div>

      {info && <div className="home__status">{info}</div>}

      {isLoading ? (
        <p>加载中...</p>
      ) : (
        <div className="home__grid" id="latest">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </section>
  )
}

