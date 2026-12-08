import { useEffect, useState } from 'react'
import { getProjects } from '../api/projects'
import { useLanguage } from '../i18n/language'
import type { Project } from '../types/types'

export type ProjectsState =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'success'; projects: Project[] }

export function useProjects() {
  const { language } = useLanguage()
  const [state, setState] = useState<ProjectsState>({ status: 'loading' })

  useEffect(() => {
    let active = true

    getProjects(language)
      .then((projects) => {
        if (active) setState({ status: 'success', projects })
      })
      .catch((error: unknown) => {
        console.error('Could not load projects:', error)
        if (active) setState({ status: 'error' })
      })

    return () => {
      active = false
    }
  }, [language])

  return state
}
