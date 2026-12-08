import { TAGS, type Project, type Tag } from '../types/types'

export type ProjectFilters = {
  searchTerm?: string
  member?: string
  tag?: string
}

export type ProjectsSearch = {
  q?: string
  member?: string
  tag?: Tag
}

export function validateProjectsSearch(
  search: Record<string, unknown>,
): ProjectsSearch {
  const rawQ =
    typeof search.q === 'string' || typeof search.q === 'number'
      ? String(search.q)
      : ''
  const rawTag =
    typeof search.tag === 'string' ? search.tag.trim().toLowerCase() : ''

  return {
    q: rawQ.trim() === '' ? undefined : rawQ,
    member: typeof search.member === 'string' ? search.member : undefined,
    tag: TAGS.find((tag) => tag.toLowerCase() === rawTag),
  }
}

export function filterProjects(
  projects: Project[],
  filters: ProjectFilters,
): Project[] {
  const searchText = filters.searchTerm
    ? filters.searchTerm.trim().toLowerCase()
    : ''
  const memberText = filters.member ? filters.member.trim().toLowerCase() : ''
  const tagText = filters.tag ? filters.tag.trim().toLowerCase() : ''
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
      (tagText === '' ||
        project.tags.some((t) => t.toLowerCase() === tagText)) &&
      (memberText === '' || project.collaborators.includes(memberText))
    )
  })
  return results
}

export function parseProjectDate(date: string): Date | undefined {
  if (date === '') return undefined
  const parsed = new Date(date)
  return Number.isNaN(parsed.getTime()) ? undefined : parsed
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

export function getUsedMemberSlugs(projects: Project[]): string[] {
  const allSlugs = projects.flatMap((project) => project.collaborators)
  return [...new Set(allSlugs)]
}

export function getUsedTags(projects: Project[]): Tag[] {
  const allTags = projects.flatMap((project) => project.tags)
  const usedTags = new Set(allTags)
  return TAGS.filter((tag) => usedTags.has(tag))
}
