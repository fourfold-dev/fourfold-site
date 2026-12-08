import { useEffect, useState } from 'react'
import { getMembers } from '../../api/members'
import { fetchPosts } from '../../api/posts'
import { getProjects } from '../../api/projects'
import {
  indexMembers,
  indexProjects,
  searchPages,
  indexPosts,
  type SiteSearchItem,
} from '../../lib/siteSearchIndex'

export function useSiteSearchItems() {
  const [members, setMembers] = useState<SiteSearchItem[]>([])
  const [projects, setProjects] = useState<SiteSearchItem[]>([])
  const [posts, setPosts] = useState<SiteSearchItem[]>([])
  const [pending, setPending] = useState(3)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let active = true

    function handleError() {
      if (active) setFailed(true)
    }

    function handleSettled() {
      if (active) setPending((count) => count - 1)
    }

    void getMembers('fa')
      .then(indexMembers)
      .then((items) => {
        if (active) setMembers(items)
      })
      .catch(handleError)
      .finally(handleSettled)

    void getProjects('fa')
      .then(indexProjects)
      .then((items) => {
        if (active) setProjects(items)
      })
      .catch(handleError)
      .finally(handleSettled)

    void fetchPosts('fa')
      .then(indexPosts)
      .then((items) => {
        if (active) setPosts(items)
      })
      .catch(handleError)
      .finally(handleSettled)

    return () => {
      active = false
    }
  }, [])

  return {
    items: [...searchPages, ...members, ...projects, ...posts],
    loading: pending > 0,
    failed,
  }
}
