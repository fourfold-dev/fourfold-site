import { useEffect, useState } from 'react'
import { getMembers } from '../api/members'
import { useLanguage, type Language } from '../i18n/language'
import type { Member } from '../types/types'

export type MembersState =
  | { status: 'loading' }
  | { status: 'error'; retry: () => void }
  | { status: 'success'; members: Member[] }

const loadingState: MembersState = { status: 'loading' }

export function useMembers(): MembersState {
  const { language } = useLanguage()
  const [result, setResult] = useState<{
    language: Language
    state: MembersState
  }>()
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let active = true

    function retry() {
      setResult(undefined)
      setAttempt((previous) => previous + 1)
    }

    getMembers(language)
      .then((members) => {
        if (active)
          setResult({ language, state: { status: 'success', members } })
      })
      .catch((error: unknown) => {
        console.error('Could not load members:', error)
        if (active) setResult({ language, state: { status: 'error', retry } })
      })

    return () => {
      active = false
    }
  }, [language, attempt])

  return result?.language === language ? result.state : loadingState
}
