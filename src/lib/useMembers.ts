import { useEffect, useState } from 'react'
import { getMembers } from '../api/members'
import { useLanguage } from '../i18n/language'
import type { Member } from '../types/types'

export type MembersState =
  | { status: 'loading' }
  | { status: 'error'; retry: () => void }
  | { status: 'success'; members: Member[] }

export function useMembers() {
  const { language } = useLanguage()
  const [state, setState] = useState<MembersState>({ status: 'loading' })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let active = true

    function retry() {
      setState({ status: 'loading' })
      setAttempt((previous) => previous + 1)
    }

    getMembers(language)
      .then((members) => {
        if (active) setState({ status: 'success', members })
      })
      .catch((error: unknown) => {
        console.error('Could not load members:', error)
        if (active) setState({ status: 'error', retry })
      })

    return () => {
      active = false
    }
  }, [language, attempt])

  return state
}
