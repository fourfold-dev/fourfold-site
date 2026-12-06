import ProjectCard from '../components/projects/ProjectCard'
import { getMemberBySlug } from '../lib/members'
import { useMembers } from '../lib/useMembers'
import { useProjects } from '../lib/useProjects'
import './ProjectsPage.css'

const labels = {
  title: 'پروژه‌ها',
  loading: 'در حال بارگذاری پروژه‌ها…',
  error: 'دریافت اطلاعات پروژه‌ها ممکن نشد.',
}

export default function ProjectsPage() {
  const state = useProjects()
  const members = useMembers()

  return (
    <>
      <h1>{labels.title}</h1>
      {state.status === 'loading' ? (
        <p role="status">{labels.loading}</p>
      ) : state.status === 'error' ? (
        <p role="alert">{labels.error}</p>
      ) : (
        <ul className="projects-list">
          {state.projects.map((project, index) => (
            <li key={project.id}>
              <ProjectCard
                project={project}
                memberNames={project.collaborators.map(
                  (slug) => getMemberBySlug(members, slug)?.name ?? slug,
                )}
                position={index + 1}
                total={state.projects.length}
              />
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
