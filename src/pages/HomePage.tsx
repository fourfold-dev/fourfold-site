import { Link } from '@tanstack/react-router'
import { useState } from 'react'
import FeaturedProjects from '../components/home/FeaturedProjects.tsx'
import { homePortraits, team } from '../data/team.ts'
import { useLanguage, type Language } from '../i18n/language.ts'
import { getMemberBySlug } from '../lib/members.ts'
import { useMembers } from '../lib/useMembers.ts'
import './HomePage.css'
import LatestPosts from '../components/home/LatestPosts.tsx'

const fa = {
  teamMembers: 'اعضای تیم',
  resumeOf: (name: string) => `رزومهٔ ${name}`,
  contactTitle: 'تماس با تیم',
  contactText: 'برای کپی ایمیل، روی اسم یکی از اعضا بزنید.',
  copyEmail: (name: string) => `کپی ایمیل ${name}`,
  copied: (name: string) => `ایمیل ${name} کپی شد.`,
  copyFailed: 'ایمیل کپی نشد. آدرس رو دستی کپی کنید.',
}

const en: typeof fa = {
  teamMembers: 'Team members',
  resumeOf: (name: string) => `${name}'s résumé`,
  contactTitle: 'Contact the team',
  contactText: 'Select a team member to copy their email address.',
  copyEmail: (name: string) => `Copy email address for ${name}`,
  copied: (name: string) => `${name}'s email address was copied.`,
  copyFailed: 'Could not copy the email address. Copy it manually.',
}

const translations: Record<Language, typeof fa> = { fa, en }

export default function HomePage() {
  const { language } = useLanguage()
  const [copyResult, setCopyResult] = useState<{
    slug: string
    copied: boolean
  }>()
  const labels = translations[language]
  const teamText = team[language]
  const membersState = useMembers()
  const members = membersState.status === 'success' ? membersState.members : []
  const contacts = members.filter(({ links }) => links.email)
  const resultMember = copyResult && getMemberBySlug(contacts, copyResult.slug)

  async function copyEmail(slug: string, email: string) {
    try {
      await navigator.clipboard.writeText(email)
      setCopyResult({ slug, copied: true })
    } catch {
      setCopyResult({ slug, copied: false })
    }
  }

  return (
    <main>
      <section className="theme-hero home-hero" aria-labelledby="home-title">
        <div className="home-hero__intro">
          <p>{teamText.name}</p>

          <h1 id="home-title">{teamText.headline}</h1>
          <p>{teamText.description}</p>
        </div>

        <ul className="home-hero__portraits" aria-label={labels.teamMembers}>
          {homePortraits.map(({ slug, width, height }) => {
            const member = getMemberBySlug(members, slug)
            const dutyId = `home-portrait-duty-${slug}`

            return (
              <li key={slug}>
                <Link
                  to="/team/$slug"
                  params={{ slug }}
                  className="home-hero__portrait"
                  data-member={slug}
                  aria-label={labels.resumeOf(member?.name ?? slug)}
                  aria-describedby={member ? dutyId : undefined}
                >
                  <img
                    src={`${import.meta.env.BASE_URL}images/home/${slug}-cut.webp`}
                    alt=""
                    width={width}
                    height={height}
                  />
                  {member && (
                    <span className="home-hero__badge">
                      <strong>{member.name}</strong>
                      <span id={dutyId}>{member.duty}</span>
                    </span>
                  )}
                </Link>
              </li>
            )
          })}
        </ul>
      </section>
      <FeaturedProjects members={members} />

      <LatestPosts members={members} />

      {contacts.length > 0 && (
        <section
          className="site-container home-contact"
          aria-labelledby="team-contact-title"
        >
          <h2 id="team-contact-title">{labels.contactTitle}</h2>
          <p>{labels.contactText}</p>
          <ul className="home-contact__links">
            {contacts.map(({ slug, name, links }) => (
              <li key={slug}>
                <button
                  type="button"
                  aria-label={labels.copyEmail(name)}
                  data-member={slug}
                  onClick={() => copyEmail(slug, links.email)}
                >
                  {name}
                </button>
              </li>
            ))}
          </ul>
          <p className="home-contact__notice" role="status">
            {resultMember &&
              (copyResult.copied ? (
                labels.copied(resultMember.name)
              ) : (
                <>
                  {labels.copyFailed} <bdi>{resultMember.links.email}</bdi>
                </>
              ))}
          </p>
        </section>
      )}
    </main>
  )
}
