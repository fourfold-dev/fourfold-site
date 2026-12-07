import { Link } from '@tanstack/react-router'
import type { Project, ProjectKind } from '../../types/types'
import Card from '../ui/Card'
import Chip from '../ui/Chip'
import './ProjectCard.css'

type Labels = {
  of: string
  by: string
  kinds: Record<ProjectKind, string>
}

const labels: Labels = {
  of: 'از',
  by: 'توسط',
  kinds: {
    'Team project': 'پروژهٔ تیمی',
    'Gang of Forty': 'Gang of Forty',
    'Personal project': 'پروژهٔ شخصی',
  },
}

const numberFormat = new Intl.NumberFormat('fa-IR', {
  minimumIntegerDigits: 2,
})

const listFormat = new Intl.ListFormat('fa', {
  style: 'long',
  type: 'conjunction',
})

type ProjectCardProps = {
  project: Project
  memberNames: string[]
  position: number
  total: number
}

export default function ProjectCard({
  project,
  memberNames,
  position,
  total,
}: ProjectCardProps) {
  return (
    <article
      className="project-card"
      data-member={
        project.collaborators.length === 1
          ? project.collaborators[0]
          : undefined
      }
    >
      <Card>
        <div className="project-card-body">
          <p className="project-card-meta">
            <span className="project-card-position">
              {numberFormat.format(position)} {labels.of}{' '}
              {numberFormat.format(total)}
            </span>
            <span className="project-card-kind" dir="auto">
              {labels.kinds[project.kind]}
            </span>
          </p>

          <div className="project-card-preview" aria-hidden="true" dir="auto">
            {project.title}
          </div>

          <h2 className="project-card-title">
            <Link
              className="project-card-link"
              to="/projects/$id"
              params={{ id: project.id }}
              dir="auto"
            >
              {project.title}
              {' — '}
              {project.subtitle}
            </Link>
          </h2>

          <p className="project-card-description" dir="auto">
            {project.description}
          </p>

          <p className="project-card-members">
            {labels.by}{' '}
            <span className="project-card-member-names">
              {listFormat.format(memberNames)}
            </span>
          </p>

          <ul className="project-card-tags">
            {project.tags.map((tag) => (
              <li key={tag} className="project-card-tag">
                <Chip>{tag}</Chip>
              </li>
            ))}
          </ul>
        </div>
      </Card>
    </article>
  )
}
