import { supabase } from '../lib/supabaseClient'
import { mockProfiles } from '../lib/mockData'

function fallback(data, message) {
  return { data, meta: { source: 'mock', message } }
}

export async function getDefaultProfile() {
  if (!supabase) {
    return fallback(mockProfiles[0], '展示本地示例作者信息。')
  }

  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .order('display_name', { ascending: true })
    .limit(1)
    .single()

  if (error) {
    console.error(error)
    return fallback(mockProfiles[0], '读取作者信息失败。')
  }

  return { data, meta: { source: 'supabase' } }
}

