import { getRouteApi } from '@tanstack/react-router'
import MemberCard from '../components/team/MemberCard'
import Button from '../components/ui/Button'
import { useLanguage, type Language } from '../i18n/language'
import { getVisibleMembers } from '../lib/members'
import { useMembers } from '../lib/useMembers'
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
  availableOnly: 'فقط اعضای آمادهٔ همکاری',
  noAvailable: 'هیچ عضوی در حال حاضر آمادهٔ همکاری نیست.',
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
  availableOnly: 'Show only available members',
  noAvailable: 'No team members are currently available for collaboration.',
}

const translations: Record<Language, typeof fa> = { fa, en }

const teamRoute = getRouteApi('/team')

export default function TeamPage() {
  const { language } = useLanguage()
  const labels = translations[language]
  const state = useMembers()
  const { available } = teamRoute.useSearch()
  const navigate = teamRoute.useNavigate()
  const visibleMembers =
    state.status === 'success'
      ? getVisibleMembers(state.members, available === true)
      : []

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
      {state.status === 'success' && state.members.length > 0 && (
        <label className="team-page__filter">
          <input
            type="checkbox"
            checked={available === true}
            onChange={(event) =>
              void navigate({
                search: event.currentTarget.checked ? { available: true } : {},
                resetScroll: false,
              })
            }
          />
          {labels.availableOnly}
        </label>
      )}
      {state.status === 'loading' ? (
        <p role="status">{labels.loading}</p>
      ) : state.status === 'error' ? (
        <div className="team-page__error">
          <p role="alert">{labels.error}</p>
          <Button onClick={state.retry}>{labels.retry}</Button>
        </div>
      ) : state.members.length === 0 ? (
        <p>{labels.empty}</p>
      ) : visibleMembers.length === 0 ? (
        <p role="status">{labels.noAvailable}</p>
      ) : (
        <ul className="team-page__members" data-filtered={available === true}>
          {visibleMembers.map((member) => (
            <li key={member.slug}>
              <MemberCard member={member} />
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}
