import { useEffect, useState } from 'react'
import { getProjects } from '../api/projects'
import { useLanguage, type Language } from '../i18n/language'
import type { Project } from '../types/types'

export type ProjectsState =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'success'; projects: Project[] }

const loadingState: ProjectsState = { status: 'loading' }

export function useProjects(): ProjectsState {
  const { language } = useLanguage()
  const [result, setResult] = useState<{
    language: Language
    state: ProjectsState
  }>()

  useEffect(() => {
    let active = true

    getProjects(language)
      .then((projects) => {
        if (active)
          setResult({ language, state: { status: 'success', projects } })
      })
      .catch((error: unknown) => {
        console.error('Could not load projects:', error)
        if (active) setResult({ language, state: { status: 'error' } })
      })

    return () => {
      active = false
    }
  }, [language])

  return result?.language === language ? result.state : loadingState
}
