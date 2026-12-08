import { Link } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { getMembers } from '../api/members.ts'
import FeaturedProjects from '../components/home/FeaturedProjects.tsx'
import { homePortraits, team } from '../data/team.ts'
import { getMemberBySlug } from '../lib/members.ts'
import type { Member } from '../types/types.ts'
import './HomePage.css'
import LatestPosts from '../components/home/LatestPosts.tsx'

export default function HomePage() {
  const [members, setMembers] = useState<Member[]>([])
  const contacts = members.filter(({ links }) => links.email)

  useEffect(() => {
    let active = true

    getMembers('fa')
      .catch(() => [])
      .then((data) => {
        if (active) setMembers(data)
      })

    return () => {
      active = false
    }
  }, [])

  return (
    <main>
      <section className="theme-hero home-hero" aria-labelledby="home-title">
        <div className="home-hero__intro">
          <p>{team.name}</p>

          <h1 id="home-title">{team.headline}</h1>
          <p>{team.description}</p>
        </div>

        <ul className="home-hero__portraits" aria-label="اعضای تیم">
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
                  aria-label={`رزومهٔ ${member?.name ?? slug}`}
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
          <h2 id="team-contact-title">تماس با تیم</h2>
          <p>برای ایمیل زدن، یکی از اعضای تیم رو انتخاب کنید.</p>
          <ul className="home-contact__links">
            {contacts.map(({ slug, name, links }) => (
              <li key={slug}>
                <a
                  href={`mailto:${links.email}`}
                  aria-label={`ایمیل به ${name}`}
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
