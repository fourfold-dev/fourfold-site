import { getRouteApi } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { getMembers } from '../api/members'
import { getMemberBySlug } from '../lib/members'
import type { Member } from '../types/types'
import NotFoundPage from './NotFoundPage'

const memberRoute = getRouteApi('/team/$slug')

export default function MemberPage() {
  const { slug } = memberRoute.useParams()
  const [members, setMembers] = useState<Member[] | 'loading' | 'error'>(
    'loading',
  )

  useEffect(() => {
    let active = true

    getMembers().then(
      (data) => {
        if (active) setMembers(data)
      },
      () => {
        if (active) setMembers('error')
      },
    )

    return () => {
      active = false
    }
  }, [])

  if (members === 'loading' || members === 'error') {
    return (
      <main lang="fa" dir="rtl">
        <h1>رزومهٔ عضو</h1>
        {members === 'loading' ? (
          <p role="status">در حال بارگذاری رزومه…</p>
        ) : (
          <p role="alert">دریافت اطلاعات رزومه ممکن نشد.</p>
        )}
      </main>
    )
  }

  const member = getMemberBySlug(members, slug)
  if (!member) return <NotFoundPage />

  return (
    <main lang="fa" dir="rtl">
      <h1>{member.name}</h1>
    </main>
  )
}
