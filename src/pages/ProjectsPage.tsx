import { getRouteApi } from '@tanstack/react-router'
import ProjectCard from '../components/projects/ProjectCard'
import { getMemberBySlug } from '../lib/members'
import { filterProjects } from '../lib/projects'
import { useMembers } from '../lib/useMembers'
import { useProjects } from '../lib/useProjects'
import './ProjectsPage.css'

const labels = {
  title: 'پروژه‌ها',
  loading: 'در حال بارگذاری پروژه‌ها…',
  error: 'دریافت اطلاعات پروژه‌ها ممکن نشد.',
}

const projectsRoute = getRouteApi('/projects')

export default function ProjectsPage() {
  const state = useProjects()
  const members = useMembers()
  const search = projectsRoute.useSearch()

  const visibleProjects =
    state.status === 'success'
      ? filterProjects(state.projects, {
          searchTerm: search.q,
          member: search.member,
          tag: search.tag,
        })
      : []

  return (
    <>
      <h1>{labels.title}</h1>
      {state.status === 'loading' ? (
        <p role="status">{labels.loading}</p>
      ) : state.status === 'error' ? (
        <p role="alert">{labels.error}</p>
      ) : (
        <ul className="projects-list">
          {visibleProjects.map((project, index) => (
            <li key={project.id}>
              <ProjectCard
                project={project}
                memberNames={project.collaborators.map(
                  (slug) => getMemberBySlug(members, slug)?.name ?? slug,
                )}
                position={index + 1}
                total={visibleProjects.length}
              />
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
