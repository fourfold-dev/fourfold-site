import { Link } from '@tanstack/react-router'
import { type CSSProperties, useEffect, useState } from 'react'
import { getProjects } from '../../api/projects.ts'
import type { Member, Project } from '../../types/types.ts'
import Card from '../ui/Card.tsx'
import Chip from '../ui/Chip.tsx'
import './FeaturedProjects.css'

const summaries: Record<string, string> = {
  'team-site': 'سایت مشترک تیم برای معرفی اعضا، پروژه‌ها و نوشته‌ها.',
  'grocery-shop': 'فروشگاه آنلاین فارسی که در بوت‌کمپ فرانت‌اند ساختیم.',
}

export default function FeaturedProjects({ members }: { members: Member[] }) {
  const [projects, setProjects] = useState<Project[] | 'loading' | 'error'>(
    'loading',
  )

  useEffect(() => {
    let active = true

    getProjects('fa').then(
      (data) => {
        if (active) {
          setProjects(data.filter((project) => project.featured))
        }
      },
      () => {
        if (active) setProjects('error')
      },
    )

    return () => {
      active = false
    }
  }, [])

  return (
    <section
      className="site-container home-projects"
      aria-labelledby="home-projects-title"
    >
      <header className="home-projects__heading">
        <h2 id="home-projects-title">پروژه‌های منتخب</h2>
        {Array.isArray(projects) && projects.some(({ liveUrl }) => liveUrl) && (
          <p className="home-projects__hint">
            برای ورود به سایت هر فروشگاه، روی کارت اون بزنید.
          </p>
        )}
      </header>

      {projects === 'loading' ? (
        <p role="status">در حال بارگذاری پروژه‌ها…</p>
      ) : projects === 'error' ? (
        <p role="status">دریافت پروژه‌ها ممکن نشد.</p>
      ) : projects.length === 0 ? (
        <p>هنوز پروژه‌ای برای نمایش نیست.</p>
      ) : (
        <ul className="home-projects__list">
          {projects.map(
            (
              { id, title, description, tags, kind, collaborators, liveUrl },
              index,
            ) => {
              const owners = members.filter(({ slug }) =>
                collaborators.includes(slug),
              )

              return (
                <li
                  key={id}
                  className="home-projects__item"
                  data-member={
                    kind === 'Gang of Forty' ? collaborators[0] : undefined
                  }
                  style={{ '--project-index': index } as CSSProperties}
                >
                  <Card>
                    <div className="home-projects__body">
                      <h3>
                        {liveUrl ? (
                          <a className="home-projects__link" href={liveUrl}>
                            <bdi>{title}</bdi>
                          </a>
                        ) : (
                          <Link
                            className="home-projects__link"
                            to="/projects/$id"
                            params={{ id }}
                          >
                            <bdi>{title}</bdi>
                          </Link>
                        )}
                      </h3>
                      <p>{summaries[id] ?? description}</p>
                      {owners.length > 0 && (
                        <ul
                          className="home-projects__owners"
                          aria-label="سازندگان پروژه"
                        >
                          {owners.map(({ slug, name, photo }) => (
                            <li key={slug}>
                              <Link
                                to="/team/$slug"
                                params={{ slug }}
                                className="home-projects__owner"
                                data-member={slug}
                              >
                                <img
                                  src={photo}
                                  alt=""
                                  width="24"
                                  height="24"
                                  loading="lazy"
                                />
                                <bdi>{name}</bdi>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                      <ul
                        className="home-projects__tags"
                        aria-label="فناوری‌ها"
                      >
                        {tags.map((tag) => (
                          <li key={tag}>
                            <Chip>
                              <bdi>{tag}</bdi>
                            </Chip>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="home-projects__preview" aria-hidden="true">
                      <div className="home-projects__window">
                        <bdi>{title}</bdi>
                        <div className="home-projects__tiles">
                          <span />
                          <span />
                          <span />
                        </div>
                      </div>
                    </div>
                  </Card>
                </li>
              )
            },
          )}
        </ul>
      )}
    </section>
  )
}
