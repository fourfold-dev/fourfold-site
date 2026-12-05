import { getRouteApi, Link } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { getMembers } from '../api/members'
import { getMemberBySlug } from '../lib/members'
import type { Member } from '../types/types'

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
  if (!member) {
    return (
      <main lang="fa" dir="rtl">
        <h1>۴۰۴ · عضو پیدا نشد</h1>
        <p>رزومه‌ای برای این آدرس پیدا نشد.</p>
        <nav aria-label="بازگشت از صفحهٔ رزومه">
          <ul>
            <li>
              <Link to="/team">اعضای تیم</Link>
            </li>
            <li>
              <Link to="/">صفحهٔ اصلی</Link>
            </li>
          </ul>
        </nav>
      </main>
    )
  }

  return (
    <main lang="fa" dir="rtl">
      <h1>{member.name}</h1>
    </main>
  )
}
