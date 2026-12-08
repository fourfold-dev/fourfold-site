import { useEffect, useState } from 'react'
import { getMembers } from '../api/members'
import MemberCard from '../components/team/MemberCard'
import Button from '../components/ui/Button'
import type { Member } from '../types/types'
import './TeamPage.css'

export default function TeamPage() {
  const [members, setMembers] = useState<Member[] | 'loading' | 'error'>(
    'loading',
  )
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let active = true

    getMembers('fa').then(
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
  }, [attempt])

  function retry() {
    setMembers('loading')
    setAttempt((previous) => previous + 1)
  }

  return (
    <main className="site-container team-page" lang="fa" dir="rtl">
      <header className="team-page__intro">
        <div>
          <p className="team-page__label">اعضای تیم</p>
          <h1 className="team-page__title">
            چهار نگاه،{' '}
            <span className="team-page__title-secondary">یک اثر مشترک</span>
          </h1>
        </div>
        <p className="team-page__description">
          ما به قدرت تفاوت‌ها باور داریم؛ به اینکه چهار ذهن مستقل می‌توانند در
          کنار یکدیگر، چیزی فراتر از یک ایده خلق کنند. هدف ما تنها توسعه محصولات
          دیجیتال نیست، بلکه ساختن تجربه‌هایی است که در آن‌ها اندیشه، خلاقیت و
          مهارت به یک هویت مشترک تبدیل می‌شوند.
        </p>
      </header>
      {members === 'loading' ? (
        <p role="status">در حال بارگذاری اعضای تیم…</p>
      ) : members === 'error' ? (
        <div className="team-page__error">
          <p role="alert">دریافت اطلاعات اعضای تیم ممکن نشد.</p>
          <Button onClick={retry}>تلاش دوباره</Button>
        </div>
      ) : members.length === 0 ? (
        <p>هنوز اطلاعاتی برای نمایش وجود ندارد.</p>
      ) : (
        <ul className="team-page__members">
          {members.map((member) => (
            <li key={member.slug}>
              <MemberCard member={member} />
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}
