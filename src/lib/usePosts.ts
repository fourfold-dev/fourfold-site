import { useEffect, useState } from 'react'
import { fetchPosts } from '../api/posts'
import { useLanguage } from '../i18n/language'
import type { Post } from '../types/types'

type PostsState =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'success'; posts: Post[] }

export function usePosts() {
  const { language } = useLanguage()
  const [state, setState] = useState<PostsState>({ status: 'loading' })

  useEffect(() => {
    let active = true

    void fetchPosts(language).then(
      (posts) => {
        if (active) setState({ status: 'success', posts })
      },
      (error: unknown) => {
        console.error('Could not load posts:', error)
        if (active) setState({ status: 'error' })
      },
    )

    return () => {
      active = false
    }
  }, [language])

  return state
}
