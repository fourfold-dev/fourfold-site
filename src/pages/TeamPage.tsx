import { useEffect, useState } from 'react'
import { getMembers } from '../api/members'
import MemberCard from '../components/team/MemberCard'
import Button from '../components/ui/Button'
import { useLanguage, type Language } from '../i18n/language'
import type { Member } from '../types/types'
import './TeamPage.css'

const fa = {
  label: 'اعضای تیم',
  titleStart: 'چهار نگاه،',
  titleSecondary: 'یک اثر مشترک',
  description:
    'ما به قدرت تفاوت‌ها باور داریم؛ به اینکه چهار ذهن مستقل می‌توانند در کنار یکدیگر، چیزی فراتر از یک ایده خلق کنند. هدف ما تنها توسعه محصولات دیجیتال نیست، بلکه ساختن تجربه‌هایی است که در آن‌ها اندیشه، خلاقیت و مهارت به یک هویت مشترک تبدیل می‌شوند.',
  loading: 'در حال بارگذاری اعضای تیم…',
  error: 'دریافت اطلاعات اعضای تیم ممکن نشد.',
  retry: 'تلاش دوباره',
  empty: 'هنوز اطلاعاتی برای نمایش وجود ندارد.',
}

const en: typeof fa = {
  label: 'Team members',
  titleStart: 'Four perspectives,',
  titleSecondary: 'one shared work',
  description:
    'We believe in the power of differences: four independent minds, side by side, can create something beyond a single idea. Our goal is not only to build digital products, but to create experiences where thought, creativity and skill become one shared identity.',
  loading: 'Loading team members…',
  error: 'Could not load the team members.',
  retry: 'Try again',
  empty: 'Nothing to show yet.',
}

const translations: Record<Language, typeof fa> = { fa, en }

export default function TeamPage() {
  const { language } = useLanguage()
  const labels = translations[language]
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
    <main className="site-container team-page">
      <header className="team-page__intro">
        <div>
          <p className="team-page__label">{labels.label}</p>
          <h1 className="team-page__title">
            {labels.titleStart}{' '}
            <span className="team-page__title-secondary">
              {labels.titleSecondary}
            </span>
          </h1>
        </div>
        <p className="team-page__description">{labels.description}</p>
      </header>
      {members === 'loading' ? (
        <p role="status">{labels.loading}</p>
      ) : members === 'error' ? (
        <div className="team-page__error">
          <p role="alert">{labels.error}</p>
          <Button onClick={retry}>{labels.retry}</Button>
        </div>
      ) : members.length === 0 ? (
        <p>{labels.empty}</p>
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
