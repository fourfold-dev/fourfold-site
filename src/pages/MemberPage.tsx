import { getRouteApi, Link } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { getMembers } from '../api/members'
import MemberPosts from '../components/team/MemberPosts'
import MemberProjects from '../components/team/MemberProjects'
import { getMemberBySlug } from '../lib/members'
import type { Member } from '../types/types'
import './MemberPage.css'

const memberRoute = getRouteApi('/team/$slug')

function CopyMemberEmail({ email, name }: { email: string; name: string }) {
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
        aria-label="کپی ایمیل"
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
        {copyState === 'copied' && <span>ایمیل {name} کپی شد.</span>}
        {copyState === 'error' && (
          <span>
            کپی ایمیل انجام نشد. آدرس را دستی کپی کنید. <bdi>{email}</bdi>
          </span>
        )}
      </p>
    </>
  )
}

export default function MemberPage() {
  const { slug } = memberRoute.useParams()
  const [members, setMembers] = useState<Member[] | 'loading' | 'error'>(
    'loading',
  )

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
  }, [])

  if (members === 'loading' || members === 'error') {
    return (
      <main className="member-resume" lang="fa" dir="rtl">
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
      <main className="member-resume" lang="fa" dir="rtl">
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
    <main
      className="member-resume"
      lang="fa"
      dir="rtl"
      data-member={member.slug}
    >
      <nav className="member-resume__breadcrumb" aria-label="مسیر صفحه">
        <Link to="/team">اعضای تیم</Link>
        <span aria-hidden="true">‹</span>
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
            دانلود رزومه (PDF)
          </a>
          <nav className="member-resume__contacts" aria-label="راه‌های ارتباطی">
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
        <h2 id="resume-about">دربارهٔ من</h2>
        <p>{member.about}</p>
      </section>
      {member.skills.length > 0 && (
        <section
          className="member-resume__section member-resume__section--skills"
          aria-labelledby="resume-skills"
        >
          <h2 id="resume-skills">مهارت‌ها</h2>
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
          <h2 id="resume-experience">سوابق و تحصیلات</h2>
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
                  <time dateTime={entry.startDate} dir="ltr">
                    {entry.startDate}
                  </time>
                  {entry.endDate !== entry.startDate && (
                    <>
                      {' تا '}
                      {entry.endDate ? (
                        <time dateTime={entry.endDate} dir="ltr">
                          {entry.endDate}
                        </time>
                      ) : (
                        'اکنون'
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
      <nav className="member-resume__team-nav" aria-label="رزومهٔ اعضای تیم">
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
