import { getRouteApi } from '@tanstack/react-router'
import FilterChips from '../components/projects/FilterChips'
import ProjectCard from '../components/projects/ProjectCard'
import ProjectsSearch from '../components/projects/ProjectsSearch'
import { getMemberBySlug } from '../lib/members'
import {
  filterProjects,
  getUsedMemberSlugs,
  getUsedTags,
} from '../lib/projects'
import { useMembers } from '../lib/useMembers'
import { useProjects } from '../lib/useProjects'
import type { Tag } from '../types/types'
import './ProjectsPage.css'

const labels = {
  title: 'پروژه‌ها',
  loading: 'در حال بارگذاری پروژه‌ها…',
  error: 'دریافت اطلاعات پروژه‌ها ممکن نشد.',
  empty: 'هنوز پروژه‌ای ثبت نشده.',
  noMatch: 'هیچ پروژه‌ای با این فیلترها پیدا نشد.',
  searchLabel: 'جست‌وجوی پروژه‌ها',
  searchPlaceholder: 'جست‌وجو در عنوان، توضیحات یا ابزار',
  membersLabel: 'اعضا',
  tagsLabel: 'ابزارها',
  all: 'همه',
}

const projectsRoute = getRouteApi('/projects')

export default function ProjectsPage() {
  const state = useProjects()
  const members = useMembers()
  const search = projectsRoute.useSearch()
  const navigate = projectsRoute.useNavigate()

  function handleSearchChange(value: string) {
    navigate({
      search: (previous) => ({
        ...previous,
        q: value === '' ? undefined : value,
      }),
      replace: true,
    })
  }

  function handleMemberSelect(value: string | undefined) {
    navigate({
      search: (previous) => ({ ...previous, member: value }),
    })
  }

  function handleTagSelect(value: Tag | undefined) {
    navigate({
      search: (previous) => ({ ...previous, tag: value }),
    })
  }

  function renderContent() {
    if (state.status === 'loading') {
      return <p role="status">{labels.loading}</p>
    }

    if (state.status === 'error') {
      return <p role="alert">{labels.error}</p>
    }

    if (state.projects.length === 0) {
      return <p role="status">{labels.empty}</p>
    }

    const visibleProjects = filterProjects(state.projects, {
      searchTerm: search.q,
      member: search.member,
      tag: search.tag,
    })

    if (visibleProjects.length === 0) {
      return <p role="status">{labels.noMatch}</p>
    }

    return (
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
    )
  }

  return (
    <main className="projects-page">
      <h1>{labels.title}</h1>
      <div className="projects-filters" role="search">
        <ProjectsSearch
          value={search.q ?? ''}
          onChange={handleSearchChange}
          label={labels.searchLabel}
          placeholder={labels.searchPlaceholder}
        />
        {state.status === 'success' && (
          <>
            <FilterChips
              label={labels.membersLabel}
              allLabel={labels.all}
              options={getUsedMemberSlugs(state.projects).map((slug) => ({
                value: slug,
                label: getMemberBySlug(members, slug)?.name ?? slug,
              }))}
              selected={search.member}
              onSelect={handleMemberSelect}
            />
            <FilterChips
              label={labels.tagsLabel}
              allLabel={labels.all}
              options={getUsedTags(state.projects).map((tag) => ({
                value: tag,
                label: tag,
              }))}
              selected={search.tag}
              onSelect={handleTagSelect}
            />
          </>
        )}
      </div>
      {renderContent()}
    </main>
  )
}
