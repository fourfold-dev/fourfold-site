import { TAGS, type Project, type Tag } from '../types/types'

export type ProjectFilters = {
  searchTerm?: string
  member?: string
  tag?: string
}

export function filterProjects(
  projects: Project[],
  filters: ProjectFilters,
): Project[] {
  const searchText = filters.searchTerm
    ? filters.searchTerm.trim().toLowerCase()
    : ''
  const results = projects.filter((project) => {
    const fields = [
      project.title,
      project.subtitle,
      project.description,
      ...project.tags,
    ]
    return (
      (searchText === '' ||
        fields.some((f) => f.toLowerCase().includes(searchText))) &&
      (!filters.tag || project.tags.some((t) => t === filters.tag)) &&
      (!filters.member || project.collaborators.includes(filters.member))
    )
  })
  return results
}

export function getProjectById(
  projects: Project[],
  id: string,
): Project | undefined {
  const result = projects.find((p) => p.id === id)
  return result
}
export function getProjectsByMember(
  projects: Project[],
  memberSlug: string,
): Project[] {
  const results = filterProjects(projects, { member: memberSlug })
  return results
}

export function getUsedTags(projects: Project[]): Tag[] {
  const allTags = projects.flatMap((project) => project.tags)
  const usedTags = new Set(allTags)
  return TAGS.filter((tag) => usedTags.has(tag))
}
