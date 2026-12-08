import { useEffect, useState } from 'react'
import { getMembers } from '../api/members'
import { useLanguage, type Language } from '../i18n/language'
import type { Member } from '../types/types'

export type MembersState =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'success'; members: Member[] }

const loadingState: MembersState = { status: 'loading' }

export function useMembers(): MembersState {
  const { language } = useLanguage()
  const [result, setResult] = useState<{
    language: Language
    state: MembersState
  }>()

  useEffect(() => {
    let active = true

    getMembers(language)
      .then((members) => {
        if (active)
          setResult({ language, state: { status: 'success', members } })
      })
      .catch((error: unknown) => {
        console.error('Could not load members:', error)
        if (active) setResult({ language, state: { status: 'error' } })
      })

    return () => {
      active = false
    }
  }, [language])

  return result?.language === language ? result.state : loadingState
}
