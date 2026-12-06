import { useEffect, useState } from 'react'
import { getMembers } from '../api/members'
import type { Member } from '../types/types'

export function useMembers() {
  const [members, setMembers] = useState<Member[]>([])

  useEffect(() => {
    let active = true

    getMembers()
      .catch(() => [])
      .then((data) => {
        if (active) setMembers(data)
      })

    return () => {
      active = false
    }
  }, [])

  return members
}
