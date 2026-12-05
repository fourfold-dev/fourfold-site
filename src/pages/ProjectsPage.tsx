import ProjectCard from '../components/projects/ProjectCard'
import type { Project } from '../types/types'
import './ProjectsPage.css'

const labels = {
  title: 'پروژه‌ها',
}

// TODO: replace with data from the useProjects hook.
const sampleProjects: Project[] = [
  {
    id: 'quartet',
    title: 'Quartet',
    subtitle: 'وب‌سایت تیم ما',
    description: 'یک منبع داده، یک دیزاین سیستم، هشت مسیر، دیپلوی با CI.',
    problem: '',
    solution: '',
    learned: [],
    tags: ['React', 'TypeScript', 'Router', 'Vite'],
    collaborators: ['fatemeh', 'rozhin', 'hamed', 'shayan'],
    kind: 'Team project',
    date: '2026-11-01',
  },
  {
    id: 'kooche',
    title: 'کوچه',
    subtitle: 'فروشگاه کالای دست‌ساز',
    description: 'فروشگاهی کوچک برای کالای دست‌ساز با سبد خرید و حالت تاریک.',
    problem: '',
    solution: '',
    learned: [],
    tags: ['React', 'CSS'],
    collaborators: ['fatemeh'],
    kind: 'Gang of Forty',
    date: '2026-06-15',
  },
  {
    id: 'shipyard',
    title: 'Shipyard',
    subtitle: 'A tiny deploy dashboard',
    description: 'Builds every branch in Docker and shows its status.',
    problem: '',
    solution: '',
    learned: [],
    tags: ['Docker', 'TypeScript'],
    collaborators: ['hamed', 'shayan'],
    kind: 'Team project',
    date: '2026-09-20',
  },
]

// TODO: replace with names from the useProjects hook (slugs converted to names).
const sampleMemberNames: Record<string, string[]> = {
  quartet: ['فاطمه', 'روژین', 'حامد', 'شایان'],
  kooche: ['فاطمه'],
  shipyard: ['حامد', 'شایان'],
}

export default function ProjectsPage() {
  return (
    <>
      <h1>{labels.title}</h1>
      <ul className="projects-list">
        {sampleProjects.map((project, index) => (
          <li key={project.id}>
            <ProjectCard
              project={project}
              memberNames={sampleMemberNames[project.id] ?? []}
              position={index + 1}
              total={sampleProjects.length}
            />
          </li>
        ))}
      </ul>
    </>
  )
}
