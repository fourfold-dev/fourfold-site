import { Link } from '@tanstack/react-router'
import type { CSSProperties } from 'react'
import { useLanguage, type Language } from '../../i18n/language.ts'
import { useProjects } from '../../lib/useProjects.ts'
import type { Member } from '../../types/types.ts'
import Card from '../ui/Card.tsx'
import Chip from '../ui/Chip.tsx'
import './FeaturedProjects.css'

const fa = {
  title: 'پروژه‌های منتخب',
  hint: 'برای ورود به سایت هر فروشگاه، روی کارت اون بزنید.',
  loading: 'در حال بارگذاری پروژه‌ها…',
  error: 'دریافت پروژه‌ها ممکن نشد.',
  empty: 'هنوز پروژه‌ای برای نمایش نیست.',
  owners: 'سازندگان پروژه',
  tools: 'فناوری‌ها',
}

const en: typeof fa = {
  title: 'Featured projects',
  hint: 'To visit a store, select its card.',
  loading: 'Loading projects…',
  error: 'Could not load the projects.',
  empty: 'No projects to show yet.',
  owners: 'Project builders',
  tools: 'Technologies',
}

const translations: Record<Language, typeof fa> = { fa, en }

export default function FeaturedProjects({ members }: { members: Member[] }) {
  const { language } = useLanguage()
  const labels = translations[language]
  const state = useProjects()
  const projects =
    state.status === 'success'
      ? state.projects.filter((project) => project.featured)
      : state.status

  return (
    <section
      className="site-container home-projects"
      aria-labelledby="home-projects-title"
    >
      <header className="home-projects__heading">
        <h2 id="home-projects-title">{labels.title}</h2>
        {Array.isArray(projects) && projects.some(({ liveUrl }) => liveUrl) && (
          <p className="home-projects__hint">{labels.hint}</p>
        )}
      </header>

      {projects === 'loading' ? (
        <p role="status">{labels.loading}</p>
      ) : projects === 'error' ? (
        <p role="status">{labels.error}</p>
      ) : projects.length === 0 ? (
        <p>{labels.empty}</p>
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
                            <bdi className="shared-text">{title}</bdi>
                          </a>
                        ) : (
                          <Link
                            className="home-projects__link"
                            to="/projects/$id"
                            params={{ id }}
                          >
                            <bdi className="shared-text">{title}</bdi>
                          </Link>
                        )}
                      </h3>
                      <p>{description}</p>
                      {owners.length > 0 && (
                        <ul
                          className="home-projects__owners"
                          aria-label={labels.owners}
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
                        aria-label={labels.tools}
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
