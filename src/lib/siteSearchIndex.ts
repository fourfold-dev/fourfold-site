import { navigation } from '../data/navigation'
import { getSortedPosts } from './posts'

type SearchDestination =
  | { to: (typeof navigation)[number]['to'] }
  | { to: '/blog/$slug'; params: { slug: string } }

export type SiteSearchItem = {
  title: string
  category: 'صفحه' | 'نوشته'
  keywords?: string
  destination: SearchDestination
}

export const searchPages: SiteSearchItem[] = navigation.map(
  ({ label, to }) => ({
    title: label,
    category: 'صفحه',
    destination: { to },
  }),
)

export const searchPosts: SiteSearchItem[] = getSortedPosts().map((post) => ({
  title: post.title,
  category: 'نوشته',
  keywords: [post.description, post.category, post.slug].join(' '),
  destination: { to: '/blog/$slug', params: { slug: post.slug } },
}))
