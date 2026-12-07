import { Link } from '@tanstack/react-router'
import { getProjectsByMember } from '../../lib/projects'
import { useProjects } from '../../lib/useProjects'
import type { ProjectKind } from '../../types/types'
import Card from '../ui/Card'
import Chip from '../ui/Chip'

const projectKindLabels: Record<ProjectKind, string> = {
  'Team project': 'پروژهٔ تیمی',
  'Gang of Forty': 'Gang of Forty',
  'Personal project': 'پروژهٔ شخصی',
}

export default function MemberProjects({ slug }: { slug: string }) {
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
        <h2 id="resume-projects">پروژه‌ها</h2>
        <Link
          className="member-resume__projects-filter"
          to="/projects"
          search={{ member: slug }}
        >
          همهٔ پروژه‌های این عضو <span aria-hidden="true">←</span>
        </Link>
      </header>
      {state.status === 'loading' ? (
        <p role="status">در حال بارگذاری پروژه‌ها…</p>
      ) : state.status === 'error' ? (
        <p role="alert">دریافت پروژه‌ها ممکن نشد.</p>
      ) : projects.length === 0 ? (
        <p>هنوز پروژه‌ای برای این عضو ثبت نشده است.</p>
      ) : (
        <ul className="member-resume__work-list member-resume__project-list">
          {projects.map((project) => (
            <li key={project.id}>
              <Link
                className="member-resume__work-link"
                to="/projects/$id"
                params={{ id: project.id }}
                aria-labelledby={`resume-project-${project.id}`}
              >
                <Card>
                  <p className="member-resume__project-meta">
                    <bdi>{projectKindLabels[project.kind]}</bdi>
                    {project.date && (
                      <>
                        {' · '}
                        <time dateTime={project.date} dir="ltr">
                          {project.date}
                        </time>
                      </>
                    )}
                  </p>
                  <h3 id={`resume-project-${project.id}`}>
                    <bdi>
                      {project.title}
                      {project.subtitle && ` — ${project.subtitle}`}
                    </bdi>
                  </h3>
                  <p dir="auto">{project.description}</p>
                  <ul
                    className="member-resume__project-tags"
                    aria-label="فناوری‌ها"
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
          ))}
        </ul>
      )}
    </section>
  )
}
