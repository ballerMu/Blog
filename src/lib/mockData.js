export const mockProfiles = [
  {
    id: '11111111-1111-1111-1111-111111111111',
    display_name: 'Alice',
    bio: '前端开发者，热爱写作与旅行。',
    avatar_url: 'https://picsum.photos/seed/alice/200'
  },
  {
    id: '22222222-2222-2222-2222-222222222222',
    display_name: 'Bob',
    bio: '写作与设计爱好者，关注教育科技。',
    avatar_url: 'https://picsum.photos/seed/bob/200'
  }
]

export const mockPosts = [
  {
    id: 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
    title: '第一篇日志',
    content: '这是示例正文……使用 Supabase 快速搭建全栈博客。',
    cover_url: 'https://picsum.photos/seed/post1/800/400',
    author_id: mockProfiles[0].id,
    published_at: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString()
  },
  {
    id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
    title: '第二篇日志',
    content: '另一篇示例正文……展示多页面路由和数据联动。',
    cover_url: 'https://picsum.photos/seed/post2/800/400',
    author_id: mockProfiles[1].id,
    published_at: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString()
  }
]

export const mockComments = [
  {
    id: 'c1',
    post_id: mockPosts[0].id,
    author_name: '访客甲',
    body: '写得真好！',
    created_at: new Date(Date.now() - 1000 * 60 * 30).toISOString()
  },
  {
    id: 'c2',
    post_id: mockPosts[1].id,
    author_name: '访客乙',
    body: '期待下一篇。',
    created_at: new Date(Date.now() - 1000 * 60 * 15).toISOString()
  }
]

