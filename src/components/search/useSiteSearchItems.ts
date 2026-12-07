import { useEffect, useState } from 'react'
import { getMembers } from '../../api/members'
import { getProjects } from '../../api/projects'
import {
  indexMembers,
  indexProjects,
  searchPages,
  searchPosts,
  type SiteSearchItem,
} from '../../lib/siteSearchIndex'

export function useSiteSearchItems() {
  const [members, setMembers] = useState<SiteSearchItem[]>([])
  const [projects, setProjects] = useState<SiteSearchItem[]>([])
  const [pending, setPending] = useState(2)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let active = true

    function handleError() {
      if (active) setFailed(true)
    }

    function handleSettled() {
      if (active) setPending((count) => count - 1)
    }

    void getMembers()
      .then(indexMembers)
      .then((items) => {
        if (active) setMembers(items)
      })
      .catch(handleError)
      .finally(handleSettled)

    void getProjects()
      .then(indexProjects)
      .then((items) => {
        if (active) setProjects(items)
      })
      .catch(handleError)
      .finally(handleSettled)

    return () => {
      active = false
    }
  }, [])

  return {
    items: [...searchPages, ...members, ...projects, ...searchPosts],
    loading: pending > 0,
    failed,
  }
}
