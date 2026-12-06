import { Link } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { getMembers } from '../api/members.ts'
import FeaturedProjects from '../components/home/FeaturedProjects.tsx'
import Button from '../components/ui/Button.tsx'
import { homePortraits, team } from '../data/team.ts'
import { getMemberBySlug } from '../lib/members.ts'
import type { Member } from '../types/types.ts'
import './HomePage.css'
import LatestPosts from '../components/home/LatestPosts.tsx'

export default function HomePage() {
  const [members, setMembers] = useState<Member[]>([])
  const [showSource, setShowSource] = useState(false)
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
          <Button
            className="home-hero__source-toggle"
            onClick={() => setShowSource((current) => !current)}
          >
            {showSource ? 'پنهان کردن کد' : 'نمایش کد اعضا'}
          </Button>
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
    </main>
  )
}
