import type { Language } from '../i18n/language'
import type { Post } from '../types/types'
import { fetchJson } from './client'
import { isRecord, keepValidData } from './validation'

const POSTS_FILE = 'posts.json'

export function isPost(value: unknown): value is Post {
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

export async function fetchPosts(language: Language): Promise<Post[]> {
  const fileName = `${language}/${POSTS_FILE}`
  const rawPosts = await fetchJson(fileName, { expectArray: true })
  return keepValidData(rawPosts, isPost, fileName)
}
