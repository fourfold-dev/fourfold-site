import { describe, expect, it } from 'vitest'
import membersText from '../../public/api/members.json?raw'
import projectsText from '../../public/api/projects.json?raw'
import { isProject } from './projects'

// Reads the real data files, so a mistake in the JSON fails the tests
const projects: unknown[] = JSON.parse(projectsText)
const members: { slug: string }[] = JSON.parse(membersText)

describe('projects.json', () => {
  it('every project passes isProject', () => {
    const invalid = projects.filter((project) => !isProject(project))
    expect(invalid).toEqual([])
  })

  it('every project id is unique', () => {
    const ids = projects.filter(isProject).map((project) => project.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('every collaborator exists in members.json', () => {
    const memberSlugs = members.map((member) => member.slug)
    const unknown = projects
      .filter(isProject)
      .flatMap((project) => project.collaborators)
      .filter((slug) => !memberSlugs.includes(slug))
    expect(unknown).toEqual([])
  })
})
