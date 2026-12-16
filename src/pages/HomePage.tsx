import { Link } from '@tanstack/react-router'
import { useState, type CSSProperties, type PointerEvent } from 'react'
import FeaturedProjects from '../components/home/FeaturedProjects.tsx'
import Button from '../components/ui/Button.tsx'
import { homePortraits, team } from '../data/team.ts'
import { useLanguage, type Language } from '../i18n/language.ts'
import { getMemberBySlug } from '../lib/members.ts'
import { useMembers } from '../lib/useMembers.ts'
import './HomePage.css'
import LatestPosts from '../components/home/LatestPosts.tsx'

const fa = {
  teamMembers: 'اعضای تیم',
  resumeOf: (name: string) => `رزومهٔ ${name}`,
  viewSource: 'نمایش کد',
  hideSource: 'پنهان کردن کد',
  openResume: 'مشاهدهٔ رزومه',
  contactTitle: 'تماس با تیم',
  contactText: 'برای کپی ایمیل، روی اسم یکی از اعضا بزنید.',
  copyEmail: (name: string) => `کپی ایمیل ${name}`,
  copied: (name: string) => `ایمیل ${name} کپی شد.`,
  copyFailed: 'ایمیل کپی نشد. آدرس رو دستی کپی کنید.',
}

const en: typeof fa = {
  teamMembers: 'Team members',
  resumeOf: (name: string) => `${name}'s résumé`,
  viewSource: 'View source',
  hideSource: 'Hide source',
  openResume: 'View résumé',
  contactTitle: 'Contact the team',
  contactText: 'Select a team member to copy their email address.',
  copyEmail: (name: string) => `Copy email address for ${name}`,
  copied: (name: string) => `${name}'s email address was copied.`,
  copyFailed: 'Could not copy the email address. Copy it manually.',
}

const translations: Record<Language, typeof fa> = { fa, en }

function moveSourceLens(event: PointerEvent<HTMLSpanElement>) {
  if (event.pointerType === 'touch') return

  const portrait = event.currentTarget
  const { left, top } = portrait.getBoundingClientRect()
  portrait.style.setProperty('--source-x', `${event.clientX - left}px`)
  portrait.style.setProperty('--source-y', `${event.clientY - top}px`)
}

export default function HomePage() {
  const { language } = useLanguage()
  const [showSource, setShowSource] = useState(false)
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
          <Button
            className="home-hero__source-toggle"
            aria-label={labels.viewSource}
            aria-pressed={showSource}
            aria-controls="home-portraits home-readable-source"
            onClick={() => setShowSource((visible) => !visible)}
          >
            <span aria-hidden="true">{'{ }'}</span>
            {showSource ? labels.hideSource : labels.viewSource}
          </Button>
        </div>

        <ul
          id="home-portraits"
          className="home-hero__portraits"
          aria-label={labels.teamMembers}
          data-show-source={showSource}
        >
          {homePortraits.map(({ slug, width, height, source, code }) => {
            const member = getMemberBySlug(members, slug)
            const imageUrl = `${import.meta.env.BASE_URL}images/home/${slug}-cut.webp`
            const dutyId = `home-portrait-duty-${slug}`
            const sourceId = `home-portrait-source-${slug}`
            const description = [
              member ? dutyId : '',
              showSource ? sourceId : '',
            ]
              .filter(Boolean)
              .join(' ')

            return (
              <li key={slug} className="home-hero__member" data-member={slug}>
                <Link
                  to="/team/$slug"
                  params={{ slug }}
                  className="home-hero__portrait"
                  data-cursor-label={labels.openResume}
                  aria-label={labels.resumeOf(member?.name ?? slug)}
                  aria-describedby={description || undefined}
                >
                  <span
                    className="home-hero__portrait-art"
                    style={
                      {
                        '--portrait-image': `url("${imageUrl}")`,
                      } as CSSProperties
                    }
                    onPointerMove={moveSourceLens}
                  >
                    <img src={imageUrl} alt="" width={width} height={height} />
                    <span
                      className="home-hero__source"
                      dir="ltr"
                      aria-hidden={!showSource}
                    >
                      {Array.from({ length: 6 }, (_, index) => (
                        <code
                          key={index}
                          id={index === 0 ? sourceId : undefined}
                          aria-hidden={index > 0}
                        >
                          <span className="home-hero__source-file">{`// ${source}`}</span>
                          {'\n'}
                          {code}
                        </code>
                      ))}
                    </span>
                  </span>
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

        <ul
          id="home-readable-source"
          className="home-hero__readable-source"
          aria-label={labels.viewSource}
          hidden={!showSource}
        >
          {showSource &&
            homePortraits.map(({ slug, source, code }) => (
              <li key={slug} className="home-hero__member" data-member={slug}>
                <strong>{getMemberBySlug(members, slug)?.name ?? slug}</strong>
                <pre dir="ltr">
                  <code>
                    <span className="home-hero__source-file">{`// ${source}`}</span>
                    {'\n'}
                    {code}
                  </code>
                </pre>
              </li>
            ))}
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
