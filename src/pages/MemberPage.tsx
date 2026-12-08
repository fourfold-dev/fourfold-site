import { getRouteApi, Link } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { getMembers } from '../api/members'
import MemberPosts from '../components/team/MemberPosts'
import MemberProjects from '../components/team/MemberProjects'
import { arrows, locales, useLanguage, type Language } from '../i18n/language'
import { getMemberBySlug } from '../lib/members'
import { parseProjectDate } from '../lib/projects'
import type { Member } from '../types/types'
import './MemberPage.css'

const fa = {
  pageTitle: 'رزومهٔ عضو',
  loading: 'در حال بارگذاری رزومه…',
  error: 'دریافت اطلاعات رزومه ممکن نشد.',
  notFoundTitle: (code: string) => `${code} · عضو پیدا نشد`,
  notFoundText: 'رزومه‌ای برای این آدرس پیدا نشد.',
  notFoundNav: 'بازگشت از صفحهٔ رزومه',
  teamMembers: 'اعضای تیم',
  homePage: 'صفحهٔ اصلی',
  breadcrumb: 'مسیر صفحه',
  downloadResume: 'دانلود رزومه (PDF)',
  contacts: 'راه‌های ارتباطی',
  about: 'دربارهٔ من',
  skills: 'مهارت‌ها',
  experience: 'سوابق و تحصیلات',
  until: 'تا',
  present: 'اکنون',
  teamNav: 'رزومهٔ اعضای تیم',
  copyEmail: 'کپی ایمیل',
  copied: (name: string) => `ایمیل ${name} کپی شد.`,
  copyFailed: 'کپی ایمیل انجام نشد. آدرس را دستی کپی کنید.',
}

const en: typeof fa = {
  pageTitle: 'Member résumé',
  loading: 'Loading résumé…',
  error: 'Could not load the résumé.',
  notFoundTitle: (code: string) => `${code} · Member not found`,
  notFoundText: 'No résumé was found at this address.',
  notFoundNav: 'Leave the résumé page',
  teamMembers: 'Team members',
  homePage: 'Home page',
  breadcrumb: 'Breadcrumb',
  downloadResume: 'Download résumé (PDF)',
  contacts: 'Contact',
  about: 'About me',
  skills: 'Skills',
  experience: 'Experience and education',
  until: 'to',
  present: 'present',
  teamNav: 'Team résumés',
  copyEmail: 'Copy email',
  copied: (name: string) => `${name}'s email was copied.`,
  copyFailed: 'Could not copy the email. Copy the address by hand.',
}

const translations: Record<Language, typeof fa> = { fa, en }

const memberRoute = getRouteApi('/team/$slug')

function CopyMemberEmail({ email, name }: { email: string; name: string }) {
  const { language } = useLanguage()
  const labels = translations[language]
  const [copyState, setCopyState] = useState<
    'idle' | 'copying' | 'copied' | 'error'
  >('idle')

  useEffect(() => {
    if (copyState !== 'copied') return

    const timeout = window.setTimeout(() => setCopyState('idle'), 4500)
    return () => window.clearTimeout(timeout)
  }, [copyState])

  async function copyEmail() {
    if (copyState === 'copying') return

    setCopyState('copying')
    try {
      await navigator.clipboard.writeText(email)
      setCopyState('copied')
    } catch {
      setCopyState('error')
    }
  }

  return (
    <>
      <button
        type="button"
        className="member-resume__copy-email"
        aria-label={labels.copyEmail}
        aria-disabled={copyState === 'copying'}
        onClick={copyEmail}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 18 18"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
          focusable="false"
        >
          <rect x="2" y="4" width="14" height="10" rx="2" />
          <path d="M2.5 5l6.5 5 6.5-5" />
        </svg>
      </button>
      <span className="member-resume__print-email" dir="ltr">
        {email}
      </span>
      <p className="member-resume__copy-notice" role="status">
        {copyState === 'copied' && <span>{labels.copied(name)}</span>}
        {copyState === 'error' && (
          <span>
            {labels.copyFailed} <bdi>{email}</bdi>
          </span>
        )}
      </p>
    </>
  )
}

export default function MemberPage() {
  const { language } = useLanguage()
  const labels = translations[language]
  const arrow = arrows[language]
  const numberFormat = new Intl.NumberFormat(locales[language])
  const monthFormat = new Intl.DateTimeFormat(locales[language], {
    calendar: 'gregory',
    year: 'numeric',
    month: 'long',
    timeZone: 'UTC',
  })
  const yearFormat = new Intl.DateTimeFormat(locales[language], {
    calendar: 'gregory',
    year: 'numeric',
    timeZone: 'UTC',
  })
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

  function formatExperienceDate(date: string) {
    const parsed = parseProjectDate(date)
    if (!parsed) return ''
    return date.length === 4
      ? yearFormat.format(parsed)
      : monthFormat.format(parsed)
  }

  if (members === 'loading' || members === 'error') {
    return (
      <main className="member-resume">
        <h1>{labels.pageTitle}</h1>
        {members === 'loading' ? (
          <p role="status">{labels.loading}</p>
        ) : (
          <p role="alert">{labels.error}</p>
        )}
      </main>
    )
  }

  const member = getMemberBySlug(members, slug)
  if (!member) {
    return (
      <main className="member-resume">
        <h1>{labels.notFoundTitle(numberFormat.format(404))}</h1>
        <p>{labels.notFoundText}</p>
        <nav aria-label={labels.notFoundNav}>
          <ul>
            <li>
              <Link to="/team">{labels.teamMembers}</Link>
            </li>
            <li>
              <Link to="/">{labels.homePage}</Link>
            </li>
          </ul>
        </nav>
      </main>
    )
  }

  return (
    <main className="member-resume" data-member={member.slug}>
      <nav className="member-resume__breadcrumb" aria-label={labels.breadcrumb}>
        <Link to="/team">{labels.teamMembers}</Link>
        <span aria-hidden="true">{arrow.separator}</span>
        <span aria-current="page">{member.name}</span>
      </nav>
      <header className="member-resume__profile">
        <div className="member-resume__identity">
          <h1>{member.name}</h1>
          <p className="member-resume__position">{member.position}</p>
          <p className="member-resume__duty">{member.duty}</p>
          <a
            className="member-resume__download"
            href={member.resumeUrl}
            download
          >
            {labels.downloadResume}
          </a>
          <nav className="member-resume__contacts" aria-label={labels.contacts}>
            {member.links.email && (
              <CopyMemberEmail
                key={member.slug}
                email={member.links.email}
                name={member.name}
              />
            )}
            <a href={member.links.github} lang="en" aria-label="GitHub">
              <svg
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M6.5 15c-3 1-3-1.5-4.5-2m9 3.5v-2.6a2.3 2.3 0 0 0-.6-1.7c2.2-.3 4.6-1.1 4.6-5a3.9 3.9 0 0 0-1-2.7 3.6 3.6 0 0 0-.1-2.7s-.8-.2-2.7 1a9.4 9.4 0 0 0-4.9 0C4.4 1.6 3.6 1.8 3.6 1.8a3.6 3.6 0 0 0-.1 2.7 3.9 3.9 0 0 0-1 2.7c0 3.9 2.4 4.7 4.6 5a2.3 2.3 0 0 0-.6 1.7v2.6" />
              </svg>
            </a>
            {member.links.linkedin && (
              <a href={member.links.linkedin} lang="en" aria-label="LinkedIn">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  aria-hidden="true"
                  focusable="false"
                >
                  <rect x="2" y="2" width="14" height="14" rx="2.5" />
                  <path d="M5.5 8v4.5M5.5 5.5v.01M8.5 12.5V8m0 2.2c0-1.4 1-2.2 2-2.2s2 .6 2 2.2v2.3" />
                </svg>
              </a>
            )}
          </nav>
        </div>
        <div className="member-resume__frame">
          <img src={member.photo} alt="" />
        </div>
      </header>
      <section
        className="member-resume__section"
        aria-labelledby="resume-about"
      >
        <h2 id="resume-about">{labels.about}</h2>
        <p>{member.about}</p>
      </section>
      {member.skills.length > 0 && (
        <section
          className="member-resume__section member-resume__section--skills"
          aria-labelledby="resume-skills"
        >
          <h2 id="resume-skills">{labels.skills}</h2>
          <ul className="member-resume__skills">
            {member.skills.map((skill) => (
              <li key={skill}>
                <bdi>{skill}</bdi>
              </li>
            ))}
          </ul>
        </section>
      )}
      {member.experience.length > 0 && (
        <section
          className="member-resume__section"
          aria-labelledby="resume-experience"
        >
          <h2 id="resume-experience">{labels.experience}</h2>
          <ol className="member-resume__timeline">
            {member.experience.map((entry) => (
              <li
                key={JSON.stringify([
                  entry.title,
                  entry.company,
                  entry.startDate,
                ])}
              >
                <p className="member-resume__dates">
                  <time dateTime={entry.startDate}>
                    {formatExperienceDate(entry.startDate)}
                  </time>
                  {entry.endDate !== entry.startDate && (
                    <>
                      {` ${labels.until} `}
                      {entry.endDate ? (
                        <time dateTime={entry.endDate}>
                          {formatExperienceDate(entry.endDate)}
                        </time>
                      ) : (
                        labels.present
                      )}
                    </>
                  )}
                </p>
                <h3>{entry.title}</h3>
                <p>{entry.company}</p>
                <p>{entry.description}</p>
              </li>
            ))}
          </ol>
        </section>
      )}
      <MemberProjects slug={member.slug} />
      <MemberPosts slug={member.slug} />
      <nav className="member-resume__team-nav" aria-label={labels.teamNav}>
        <ul>
          {members.map((teammate) => (
            <li
              className="member-resume__team-item"
              key={teammate.slug}
              data-member={teammate.slug}
            >
              {teammate.slug === member.slug ? (
                <span className="member-resume__team-link" aria-current="page">
                  {teammate.name}
                </span>
              ) : (
                <Link
                  className="member-resume__team-link"
                  to="/team/$slug"
                  params={{ slug: teammate.slug }}
                >
                  {teammate.name}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </main>
  )
}
