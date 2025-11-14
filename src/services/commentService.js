import { supabase } from '../lib/supabaseClient'
import { mockComments } from '../lib/mockData'

function fallback(data, message) {
  return { data, meta: { source: 'mock', message } }
}

export async function getCommentsByPost(postId) {
  if (!supabase) {
    return fallback(
      mockComments.filter((comment) => comment.post_id === postId),
      '评论来自本地示例数据。'
    )
  }

  const { data, error } = await supabase
    .from('comments')
    .select('*')
    .eq('post_id', postId)
    .order('created_at', { ascending: true })

  if (error) {
    console.error(error)
    return fallback([], '读取评论失败，已回退到示例评论。')
  }

  return { data, meta: { source: 'supabase' } }
}

export async function addComment(postId, payload) {
  if (!supabase) {
    return fallback(
      {
        ...payload,
        id: crypto.randomUUID(),
        post_id: postId,
        created_at: new Date().toISOString()
      },
      '评论仅保存在本地，不会写入数据库。'
    )
  }

  const { data, error } = await supabase
    .from('comments')
    .insert({ post_id: postId, ...payload })
    .select()
    .single()

  if (error) {
    throw error
  }

  return { data, meta: { source: 'supabase' } }
}

