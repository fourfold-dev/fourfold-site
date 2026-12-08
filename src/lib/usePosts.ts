import { useEffect, useState } from 'react'
import { fetchPosts } from '../api/posts'
import { useLanguage, type Language } from '../i18n/language'
import type { Post } from '../types/types'

type PostsState =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'success'; posts: Post[] }

const loadingState: PostsState = { status: 'loading' }

export function usePosts(): PostsState {
  const { language } = useLanguage()
  const [result, setResult] = useState<{
    language: Language
    state: PostsState
  }>()

  useEffect(() => {
    let active = true

    void fetchPosts(language).then(
      (posts) => {
        if (active) setResult({ language, state: { status: 'success', posts } })
      },
      (error: unknown) => {
        console.error('Could not load posts:', error)
        if (active) setResult({ language, state: { status: 'error' } })
      },
    )

    return () => {
      active = false
    }
  }, [language])

  return result?.language === language ? result.state : loadingState
}
