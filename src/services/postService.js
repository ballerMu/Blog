import { supabase } from '../lib/supabaseClient'
import { mockPosts } from '../lib/mockData'

function fallback(data, message) {
  return { data, meta: { source: 'mock', message } }
}

export async function getPosts() {
  if (!supabase) {
    return fallback(
      mockPosts,
      '尚未配置 Supabase，正在展示本地示例文章。'
    )
  }

  const { data, error } = await supabase
    .from('posts')
    .select('*')
    .order('published_at', { ascending: false })

  if (error) {
    console.error(error)
    return fallback(mockPosts, '读取 Supabase 失败，已回退到示例文章。')
  }

  return { data, meta: { source: 'supabase' } }
}

export async function getPostById(id) {
  if (!supabase) {
    const post = mockPosts.find((item) => item.id === id)
    return fallback(post ?? null, '使用假数据查看文章详情。')
  }

  const { data, error } = await supabase.from('posts').select('*').eq('id', id).single()

  if (error) {
    console.error(error)
    return fallback(null, '读取文章失败。')
  }

  return { data, meta: { source: 'supabase' } }
}

export async function createPost(payload) {
  if (!supabase) {
    const mockPost = {
      ...payload,
      id: crypto.randomUUID(),
      published_at: new Date().toISOString()
    }
    return fallback(mockPost, '未连接 Supabase，仅在本地展示草稿。')
  }

  const { data, error } = await supabase.from('posts').insert(payload).select().single()

  if (error) {
    throw error
  }

  return { data, meta: { source: 'supabase' } }
}

