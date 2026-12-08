import { useEffect, useState } from 'react'
import { getMembers } from '../api/members'
import { useLanguage } from '../i18n/language'
import type { Member } from '../types/types'

export type MembersState =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'success'; members: Member[] }

export function useMembers() {
  const { language } = useLanguage()
  const [state, setState] = useState<MembersState>({ status: 'loading' })

  useEffect(() => {
    let active = true

    getMembers(language)
      .then((members) => {
        if (active) setState({ status: 'success', members })
      })
      .catch((error: unknown) => {
        console.error('Could not load members:', error)
        if (active) setState({ status: 'error' })
      })

    return () => {
      active = false
    }
  }, [language])

  return state
}
