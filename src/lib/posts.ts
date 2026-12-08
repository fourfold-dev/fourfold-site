import bundledPosts from '../../public/api/posts.json'
import type { Post } from '../types/types'

export function getSortedPosts(posts: Post[] = bundledPosts) {
  return [...posts].sort((a, b) => b.date.localeCompare(a.date))
}

export function getPostBySlug(posts: Post[], slug: string) {
  return posts.find((post) => post.slug === slug)
}

export function getReadingMinutes(body: Post['body']) {
  const wordCount = body.join(' ').match(/\S+/g)?.length ?? 0
  return Math.max(1, Math.ceil(wordCount / 200))
}

export function getOtherPosts(posts: Post[], slug: string) {
  return posts.filter((post) => post.slug !== slug)
}
