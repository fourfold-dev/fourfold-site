import { useMemo } from 'react'
import { useLanguage } from '../../i18n/language'
import {
  getSearchPages,
  indexMembers,
  indexPosts,
  indexProjects,
} from '../../lib/siteSearchIndex'
import { useMembers } from '../../lib/useMembers'
import { usePosts } from '../../lib/usePosts'
import { useProjects } from '../../lib/useProjects'

export function useSiteSearchItems() {
  const { language } = useLanguage()
  const membersState = useMembers()
  const projectsState = useProjects()
  const postsState = usePosts()
  const states = [membersState, projectsState, postsState]

  const items = useMemo(
    () => [
      ...getSearchPages(language),
      ...(membersState.status === 'success'
        ? indexMembers(membersState.members)
        : []),
      ...(projectsState.status === 'success'
        ? indexProjects(projectsState.projects)
        : []),
      ...(postsState.status === 'success' ? indexPosts(postsState.posts) : []),
    ],
    [language, membersState, projectsState, postsState],
  )

  return {
    items,
    loading: states.some((state) => state.status === 'loading'),
    failed: states.some((state) => state.status === 'error'),
  }
}
