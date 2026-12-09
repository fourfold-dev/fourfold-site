import { Link } from '@tanstack/react-router'
import {
  arrows,
  locales,
  useLanguage,
  type Language,
} from '../../i18n/language'
import { getProjectsByMember, parseProjectDate } from '../../lib/projects'
import { useProjects } from '../../lib/useProjects'
import { kindLabels } from '../projects/labels'
import Card from '../ui/Card'
import Chip from '../ui/Chip'

const fa = {
  title: 'پروژه‌ها',
  allOfMember: 'همهٔ پروژه‌های این عضو',
  loading: 'در حال بارگذاری پروژه‌ها…',
  error: 'دریافت پروژه‌ها ممکن نشد.',
  empty: 'هنوز پروژه‌ای برای این عضو ثبت نشده است.',
  tools: 'فناوری‌ها',
}

const en: typeof fa = {
  title: 'Projects',
  allOfMember: 'All projects by this member',
  loading: 'Loading projects…',
  error: 'Could not load the projects.',
  empty: 'No projects for this member yet.',
  tools: 'Technologies',
}

const translations: Record<Language, typeof fa> = { fa, en }

export default function MemberProjects({ slug }: { slug: string }) {
  const { language } = useLanguage()
  const labels = translations[language]
  const arrow = arrows[language]
  const dateFormat = new Intl.DateTimeFormat(locales[language], {
    calendar: 'gregory',
    year: 'numeric',
    month: 'long',
    timeZone: 'UTC',
  })
  const state = useProjects()
  const projects =
    state.status === 'success'
      ? getProjectsByMember(state.projects, slug).slice(0, 2)
      : []

  return (
    <section
      className="member-resume__section member-resume__section--projects"
      aria-labelledby="resume-projects"
    >
      <header className="member-resume__projects-header">
        <h2 id="resume-projects">{labels.title}</h2>
        <Link
          className="member-resume__projects-filter"
          to="/projects"
          search={{ member: slug }}
        >
          {labels.allOfMember} <span aria-hidden="true">{arrow.forward}</span>
        </Link>
      </header>
      {state.status === 'loading' ? (
        <p role="status">{labels.loading}</p>
      ) : state.status === 'error' ? (
        <p role="alert">{labels.error}</p>
      ) : projects.length === 0 ? (
        <p>{labels.empty}</p>
      ) : (
        <ul className="member-resume__work-list member-resume__project-list">
          {projects.map((project) => {
            const projectDate = parseProjectDate(project.date)

            return (
              <li key={project.id}>
                <Link
                  className="member-resume__work-link"
                  to="/projects/$id"
                  params={{ id: project.id }}
                  aria-labelledby={`resume-project-${project.id}`}
                >
                  <Card>
                    <p className="member-resume__project-meta">
                      <bdi>{kindLabels[language][project.kind]}</bdi>
                      {projectDate && (
                        <>
                          {' · '}
                          <time dateTime={project.date}>
                            {dateFormat.format(projectDate)}
                          </time>
                        </>
                      )}
                    </p>
                    <h3 id={`resume-project-${project.id}`}>
                      <bdi>
                        <span className="shared-text">{project.title}</span>
                        {project.subtitle && ` — ${project.subtitle}`}
                      </bdi>
                    </h3>
                    <p dir="auto">{project.description}</p>
                    <ul
                      className="member-resume__project-tags"
                      aria-label={labels.tools}
                    >
                      {project.tags.map((tag) => (
                        <li key={tag}>
                          <Chip>
                            <bdi>{tag}</bdi>
                          </Chip>
                        </li>
                      ))}
                    </ul>
                  </Card>
                </Link>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
