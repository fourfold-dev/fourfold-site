import { Link } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { getMembers } from '../api/members.ts'
import { homePortraits, team } from '../data/team.ts'
import { getMemberBySlug } from '../lib/members.ts'
import type { Member } from '../types/types.ts'
import './HomePage.css'

export default function HomePage() {
  const [members, setMembers] = useState<Member[]>([])

  useEffect(() => {
    let active = true

    getMembers()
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

            return (
              <li key={slug}>
                <Link
                  to="/team/$slug"
                  params={{ slug }}
                  className="home-hero__portrait"
                  data-member={slug}
                  aria-label={`رزومهٔ ${member?.name ?? slug}`}
                >
                  <img
                    src={`${import.meta.env.BASE_URL}images/home/${slug}-cut.webp`}
                    alt=""
                    width={width}
                    height={height}
                  />
                  {member && <span>{member.name}</span>}
                </Link>
              </li>
            )
          })}
        </ul>
      </section>
    </main>
  )
}
