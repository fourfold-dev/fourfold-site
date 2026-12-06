import { Link } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { getProjects } from '../../api/projects'
import { getProjectsByMember } from '../../lib/projects'
import type { Project } from '../../types/types'
import Card from '../ui/Card'
import Chip from '../ui/Chip'

export default function MemberProjects({ slug }: { slug: string }) {
  const [projects, setProjects] = useState<Project[] | 'loading' | 'error'>(
    'loading',
  )

  useEffect(() => {
    let active = true

    getProjects().then(
      (data) => {
        if (active) setProjects(data)
      },
      () => {
        if (active) setProjects('error')
      },
    )

    return () => {
      active = false
    }
  }, [])

  const memberProjects = Array.isArray(projects)
    ? getProjectsByMember(projects, slug)
    : []

  return (
    <section
      className="member-resume__section"
      aria-labelledby="resume-projects"
    >
      <h2 id="resume-projects">پروژه‌ها</h2>
      {projects === 'loading' ? (
        <p role="status">در حال بارگذاری پروژه‌ها…</p>
      ) : projects === 'error' ? (
        <p role="alert">دریافت پروژه‌ها ممکن نشد.</p>
      ) : memberProjects.length === 0 ? (
        <p>هنوز پروژه‌ای برای این عضو ثبت نشده است.</p>
      ) : (
        <ul className="member-resume__work-list">
          {memberProjects.map((project) => (
            <li key={project.id}>
              <Card>
                <h3>
                  <Link to="/projects/$id" params={{ id: project.id }}>
                    <bdi>{project.title}</bdi>
                  </Link>
                </h3>
                <p>
                  {project.kind === 'Team project'
                    ? 'پروژهٔ تیمی'
                    : project.kind}
                </p>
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
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
