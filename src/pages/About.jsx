import { useQuery } from '@tanstack/react-query'
import './About.css'
import { getDefaultProfile } from '../services'

export default function About() {
  const { data, isLoading } = useQuery({
    queryKey: ['profile'],
    queryFn: getDefaultProfile
  })

  if (isLoading) {
    return <p>加载中...</p>
  }

  const profile = data?.data
  const status = data?.meta?.message ?? ''

  return (
    <section className="about">
      {status && <div className="about__status">{status}</div>}
      <img src={profile.avatar_url} alt={profile.display_name} />
      <h1>{profile.display_name}</h1>
      <p>{profile.bio}</p>
      <div className="about__grid">
        <div>
          <h3>站点介绍</h3>
          <p>此 Demo 展示三页面结构、评论功能以及后台投稿表单。</p>
        </div>
        <div>
          <h3>技术栈</h3>
          <ul>
            <li>React + Vite + React Router</li>
            <li>Supabase 数据存储与 Auth</li>
            <li>Netlify 部署与环境变量</li>
          </ul>
        </div>
      </div>
    </section>
  )
}

