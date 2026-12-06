import type { Post } from '../types/types'

export const posts: Post[] = [
  {
    slug: 'blog-routing',
    title: 'چطور مسیرهای وبلاگ رو ساختیم؟',
    description: 'مروری کوتاه بر مسیر لیست نوشته‌ها و صفحهٔ هر مقاله.',
    body: [
      'صفحهٔ وبلاگ فهرست همهٔ نوشته‌ها رو نمایش می‌ده.',
      'هر نوشته آدرس خودش رو داره تا بشه مستقیم لینکش رو باز کرد.',
    ],
    author: 'hamed',
    category: 'تصمیم فنی',
    date: '2026-12-02',
  },
]
