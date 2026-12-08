import type { Post } from '../types/types'
import { fetchJson } from './client'
import { isRecord, keepValidData } from './validation'

const POSTS_FILE = 'posts.json'

function isPost(value: unknown): value is Post {
  return (
    isRecord(value) &&
    typeof value.slug === 'string' &&
    typeof value.title === 'string' &&
    typeof value.description === 'string' &&
    Array.isArray(value.body) &&
    value.body.every((paragraph) => typeof paragraph === 'string') &&
    typeof value.author === 'string' &&
    (value.category === undefined || typeof value.category === 'string') &&
    typeof value.date === 'string'
  )
}

export async function fetchPosts(): Promise<Post[]> {
  const rawPosts = await fetchJson(POSTS_FILE, { expectArray: true })
  return keepValidData(rawPosts, isPost, POSTS_FILE)
}
