import { getRouteApi } from '@tanstack/react-router'
import { useRef } from 'react'
import FilterChips from '../components/projects/FilterChips'
import ProjectCard from '../components/projects/ProjectCard'
import ProjectsSearch from '../components/projects/ProjectsSearch'
import { locales, useLanguage, type Language } from '../i18n/language'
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

const fa = {
  eyebrow: 'پروژه‌ها',
  titleStart: 'هر آنچه',
  titleEmphasis: 'منتشر کردیم.',
  loading: 'در حال بارگذاری پروژه‌ها…',
  error: 'دریافت اطلاعات پروژه‌ها ممکن نشد.',
  empty: 'هنوز پروژه‌ای ثبت نشده.',
  noMatch: 'هیچ پروژه‌ای با این فیلترها پیدا نشد.',
  searchLabel: 'جست‌وجو',
  searchPlaceholder: 'عنوان، توضیحات یا ابزار',
  membersLabel: 'اعضا',
  tagsLabel: 'ابزارها',
  all: 'همه',
  countOne: (count: string) => `${count} پروژه پیدا شد`,
  countOther: (count: string) => `${count} پروژه پیدا شد`,
  clearFilters: 'پاک کردن فیلترها',
}

const en: typeof fa = {
  eyebrow: 'Projects',
  titleStart: 'Everything',
  titleEmphasis: "we've shipped.",
  loading: 'Loading projects…',
  error: 'Could not load the projects.',
  empty: 'No projects yet.',
  noMatch: 'No projects match these filters.',
  searchLabel: 'Search',
  searchPlaceholder: 'Title, description or tool',
  membersLabel: 'Members',
  tagsLabel: 'Tools',
  all: 'All',
  countOne: (count: string) => `${count} project found`,
  countOther: (count: string) => `${count} projects found`,
  clearFilters: 'Clear filters',
}

const translations: Record<Language, typeof fa> = { fa, en }

const projectsRoute = getRouteApi('/projects')

export default function ProjectsPage() {
  const { language } = useLanguage()
  const labels = translations[language]
  const numberFormat = new Intl.NumberFormat(locales[language])
  const state = useProjects()
  const membersState = useMembers()
  const members = membersState.status === 'success' ? membersState.members : []
  const search = projectsRoute.useSearch()
  const navigate = projectsRoute.useNavigate()
  const statusRef = useRef<HTMLParagraphElement>(null)

  const hasFilters =
    search.q !== undefined ||
    search.member !== undefined ||
    search.tag !== undefined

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

  function handleClearFilters() {
    navigate({
      search: (previous) => ({
        ...previous,
        q: undefined,
        member: undefined,
        tag: undefined,
      }),
    })
    // The clear button disappears after this click, so keyboard focus would
    // fall back to the start of the page. Move it to the status message instead:
    // the user keeps their place and hears the new count.
    statusRef.current?.focus()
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
    const visibleCount = numberFormat.format(visibleProjects.length)

    return (
      <>
        <div className="projects-results-bar">
          <p
            className="projects-count"
            role="status"
            ref={statusRef}
            tabIndex={-1}
          >
            {visibleProjects.length === 0 && labels.noMatch}
            {visibleProjects.length === 1 && labels.countOne(visibleCount)}
            {visibleProjects.length > 1 && labels.countOther(visibleCount)}
          </p>
          {hasFilters && (
            <button
              className="projects-clear"
              type="button"
              onClick={handleClearFilters}
            >
              {labels.clearFilters}
              <span aria-hidden="true">×</span>
            </button>
          )}
        </div>
        {visibleProjects.length > 0 && (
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

  return (
    <main
      className="site-container projects-page"
      aria-labelledby="projects-title"
    >
      <header className="projects-heading">
        <p>{labels.eyebrow}</p>
        <h1 id="projects-title">
          {labels.titleStart} <span>{labels.titleEmphasis}</span>
        </h1>
      </header>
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
                member: slug,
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
