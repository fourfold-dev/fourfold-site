import { getRouteApi, Link } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { getMembers } from '../api/members'
import MemberPosts from '../components/team/MemberPosts'
import MemberProjects from '../components/team/MemberProjects'
import { getMemberBySlug } from '../lib/members'
import type { Member } from '../types/types'
import './MemberPage.css'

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
          <nav className="member-resume__contacts" aria-label="راه‌های ارتباطی">
            {member.links.email && (
              <a href={`mailto:${member.links.email}`}>ایمیل</a>
            )}
            <a href={member.links.github} lang="en">
              GitHub
            </a>
            {member.links.linkedin && (
              <a href={member.links.linkedin} lang="en">
                LinkedIn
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
    </main>
  )
}
