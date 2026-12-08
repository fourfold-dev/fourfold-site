import { getRouteApi, Link } from '@tanstack/react-router'
import { kindLabels } from '../components/projects/labels'
import Chip from '../components/ui/Chip'
import { arrows, locales, useLanguage, type Language } from '../i18n/language'
import { getMemberBySlug } from '../lib/members'
import { getProjectById, parseProjectDate } from '../lib/projects'
import { useMembers } from '../lib/useMembers'
import { useProjects } from '../lib/useProjects'
import NotFoundPage from './NotFoundPage'
import './ProjectDetails.css'

const fa = {
  pageTitle: 'پروژه',
  loading: 'در حال بارگذاری پروژه…',
  error: 'دریافت اطلاعات پروژه ممکن نشد.',
  breadcrumb: 'مسیر صفحه',
  projects: 'پروژه‌ها',
  liveSite: 'مشاهدهٔ سایت',
  repository: 'مخزن کد',
  links: 'پیوندهای پروژه',
  problem: 'مسئله',
  solution: 'راه‌حل',
  learned: 'آنچه یاد گرفتیم',
  facts: 'مشخصات پروژه',
  builders: 'سازندگان',
  tools: 'ابزارها',
  moreProjects: 'پروژه‌های دیگر',
  allProjects: 'همهٔ پروژه‌ها',
}

const en: typeof fa = {
  pageTitle: 'Project',
  loading: 'Loading project…',
  error: 'Could not load the project.',
  breadcrumb: 'Breadcrumb',
  projects: 'Projects',
  liveSite: 'Visit site',
  repository: 'Source code',
  links: 'Project links',
  problem: 'Problem',
  solution: 'Solution',
  learned: 'What we learned',
  facts: 'Project facts',
  builders: 'Built by',
  tools: 'Tools',
  moreProjects: 'More projects',
  allProjects: 'All projects',
}

const translations: Record<Language, typeof fa> = { fa, en }

const projectRoute = getRouteApi('/projects/$id')

export default function ProjectDetails() {
  const { language } = useLanguage()
  const labels = translations[language]
  const arrow = arrows[language]
  const dateFormat = new Intl.DateTimeFormat(locales[language], {
    calendar: 'gregory',
    year: 'numeric',
    month: 'long',
    timeZone: 'UTC',
  })
  const sectionNumber = new Intl.NumberFormat(locales[language], {
    minimumIntegerDigits: 2,
  })
  const { id } = projectRoute.useParams()
  const state = useProjects()
  const members = useMembers()

  if (state.status === 'loading' || state.status === 'error') {
    return (
      <main className="site-container project-details">
        <h1 className="project-details-title">{labels.pageTitle}</h1>
        {state.status === 'loading' ? (
          <p role="status">{labels.loading}</p>
        ) : (
          <p role="alert">{labels.error}</p>
        )}
      </main>
    )
  }

  const project = getProjectById(state.projects, id)
  if (!project) return <NotFoundPage />

  const projectDate = parseProjectDate(project.date)
  const hasLinks =
    project.liveUrl !== undefined || project.repoUrl !== undefined

  return (
    <main
      className="site-container project-details"
      data-member={
        project.collaborators.length === 1
          ? project.collaborators[0]
          : undefined
      }
    >
      <nav
        className="project-details-breadcrumb"
        aria-label={labels.breadcrumb}
      >
        <ol>
          <li>
            <Link to="/projects">{labels.projects}</Link>
          </li>
          <li aria-hidden="true">{arrow.separator}</li>
          <li aria-current="page">
            <span dir="auto">{project.title}</span>
          </li>
        </ol>
      </nav>

      <header className="project-details-header">
        <p className="project-details-meta">
          {kindLabels[language][project.kind]}
          {projectDate && (
            <>
              <span aria-hidden="true"> · </span>
              <time dateTime={project.date}>
                {dateFormat.format(projectDate)}
              </time>
            </>
          )}
        </p>
        <h1 className="project-details-title">
          <span dir="auto">{project.title}</span>{' '}
          <span className="project-details-subtitle" dir="auto">
            {project.subtitle}
          </span>
        </h1>
        <p className="project-details-description" dir="auto">
          {project.description}
        </p>
        {hasLinks && (
          <ul className="project-details-links" aria-label={labels.links}>
            {project.liveUrl !== undefined && (
              <li>
                <a
                  className="project-details-link project-details-link-primary"
                  href={project.liveUrl}
                >
                  {labels.liveSite} <span aria-hidden="true">↗</span>
                </a>
              </li>
            )}
            {project.repoUrl !== undefined && (
              <li>
                <a className="project-details-link" href={project.repoUrl}>
                  {labels.repository} <span aria-hidden="true">↗</span>
                </a>
              </li>
            )}
          </ul>
        )}
      </header>

      <div className="project-details-preview" aria-hidden="true" dir="auto">
        {project.title}
      </div>

      <div className="project-details-body">
        <div className="project-details-main">
          <section aria-labelledby="project-problem">
            <h2 id="project-problem">
              <span className="project-details-section-number">
                {sectionNumber.format(1)}
              </span>
              <span
                className="project-details-section-separator"
                aria-hidden="true"
              >
                {' · '}
              </span>
              {labels.problem}
            </h2>
            <p className="project-details-problem" dir="auto">
              {project.problem}
            </p>
          </section>
          <section aria-labelledby="project-solution">
            <h2 id="project-solution">
              <span className="project-details-section-number">
                {sectionNumber.format(2)}
              </span>
              <span
                className="project-details-section-separator"
                aria-hidden="true"
              >
                {' · '}
              </span>
              {labels.solution}
            </h2>
            <p className="project-details-solution" dir="auto">
              {project.solution}
            </p>
          </section>
          <section aria-labelledby="project-learned">
            <h2 id="project-learned">
              <span className="project-details-section-number">
                {sectionNumber.format(3)}
              </span>
              <span
                className="project-details-section-separator"
                aria-hidden="true"
              >
                {' · '}
              </span>
              {labels.learned}
            </h2>
            <ul className="project-details-learned">
              {project.learned.map((item) => (
                <li key={item}>
                  <span
                    className="project-details-learned-arrow"
                    aria-hidden="true"
                  >
                    {arrow.forward}
                  </span>
                  <span dir="auto">{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="project-details-facts" aria-label={labels.facts}>
          <section aria-labelledby="project-builders">
            <h2 id="project-builders">{labels.builders}</h2>
            <ul className="project-details-builders">
              {project.collaborators.map((slug) => {
                const member = getMemberBySlug(members, slug)

                return (
                  <li key={slug} data-member={slug}>
                    <Link
                      className="project-details-builder-link"
                      to="/team/$slug"
                      params={{ slug }}
                    >
                      {member && (
                        <img
                          className="project-details-builder-photo"
                          src={member.photo}
                          alt=""
                          width="44"
                          height="44"
                          loading="lazy"
                        />
                      )}
                      <span className="project-details-builder-identity">
                        <span
                          className="project-details-builder-name"
                          dir="auto"
                        >
                          {member?.name ?? slug}
                        </span>

                        {member && (
                          <span
                            className="project-details-builder-position"
                            dir="auto"
                          >
                            {member.position}
                          </span>
                        )}
                      </span>

                      <span
                        className="project-details-builder-arrow"
                        aria-hidden="true"
                      >
                        {arrow.forward}
                      </span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </section>
          <section aria-labelledby="project-tools">
            <h2 id="project-tools">{labels.tools}</h2>
            <ul className="project-details-tools">
              {project.tags.map((tag) => (
                <li key={tag}>
                  <Chip>{tag}</Chip>
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>

      <nav className="project-details-more" aria-label={labels.moreProjects}>
        <Link className="project-details-link" to="/projects">
          <span aria-hidden="true">{arrow.back}</span> {labels.allProjects}
        </Link>
      </nav>
    </main>
  )
}
