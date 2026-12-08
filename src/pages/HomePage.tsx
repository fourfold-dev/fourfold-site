import { Link } from '@tanstack/react-router'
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
  contactText: 'برای ایمیل زدن، یکی از اعضای تیم رو انتخاب کنید.',
  emailTo: (name: string) => `ایمیل به ${name}`,
}

const en: typeof fa = {
  teamMembers: 'Team members',
  resumeOf: (name: string) => `${name}'s résumé`,
  contactTitle: 'Contact the team',
  contactText: 'To send an email, choose a team member.',
  emailTo: (name: string) => `Email ${name}`,
}

const translations: Record<Language, typeof fa> = { fa, en }

export default function HomePage() {
  const { language } = useLanguage()
  const labels = translations[language]
  const teamText = team[language]
  const membersState = useMembers()
  const members = membersState.status === 'success' ? membersState.members : []
  const contacts = members.filter(({ links }) => links.email)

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
                <a
                  href={`mailto:${links.email}`}
                  aria-label={labels.emailTo(name)}
                  data-member={slug}
                >
                  {name}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  )
}
