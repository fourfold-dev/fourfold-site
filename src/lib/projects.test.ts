import { describe, expect, it } from 'vitest'
import type { Project } from '../types/types'
import {
  filterProjects,
  getProjectById,
  getProjectsByMember,
  getUsedMemberSlugs,
  getUsedTags,
  parseProjectDate,
  validateProjectsSearch,
} from './projects'

// Fills every required field, so each fake project only shows what matters
function makeProject(fields: Partial<Project>): Project {
  return {
    id: 'project',
    title: 'Project',
    subtitle: '',
    description: '',
    problem: '',
    solution: '',
    learned: [],
    tags: [],
    collaborators: [],
    kind: 'Team project',
    date: '',
    ...fields,
  }
}

const shop = makeProject({
  id: 'shop',
  title: 'Online Shop',
  tags: ['React', 'TypeScript'],
  collaborators: ['fatemeh', 'hamed'],
})

const blog = makeProject({
  id: 'blog',
  title: 'Team Blog',
  tags: ['CSS'],
  collaborators: ['rozhin'],
})

const api = makeProject({
  id: 'api',
  title: 'Shop API',
  tags: ['Node.js', 'React'],
  collaborators: ['hamed'],
})

const projects = [shop, blog, api]

describe('filterProjects', () => {
  it('returns all projects when no filters are set', () => {
    expect(filterProjects(projects, {})).toEqual(projects)
  })

  it('finds projects by search text, ignoring case', () => {
    expect(filterProjects(projects, { searchTerm: 'BLOG' })).toEqual([blog])
  })

  it('ignores spaces around the search text', () => {
    expect(filterProjects(projects, { searchTerm: '  blog  ' })).toEqual([blog])
  })

  it('keeps only projects with the selected tag', () => {
    expect(filterProjects(projects, { tag: 'CSS' })).toEqual([blog])
  })

  it('keeps only projects by the selected member', () => {
    expect(filterProjects(projects, { member: 'hamed' })).toEqual([shop, api])
  })

  it('matches the member ignoring case and spaces', () => {
    expect(filterProjects(projects, { member: ' Fatemeh ' })).toEqual([shop])
  })

  it('combines search, tag and member filters', () => {
    expect(
      filterProjects(projects, {
        searchTerm: 'shop',
        tag: 'React',
        member: 'hamed',
      }),
    ).toEqual([shop, api])
    expect(
      filterProjects(projects, {
        searchTerm: 'shop',
        tag: 'Node.js',
        member: 'hamed',
      }),
    ).toEqual([api])
  })

  it('returns an empty list when nothing matches', () => {
    expect(filterProjects(projects, { searchTerm: 'banana' })).toEqual([])
  })
})

describe('getProjectById', () => {
  it('returns the project with the given id', () => {
    expect(getProjectById(projects, 'blog')).toBe(blog)
  })

  it('returns undefined for an unknown id', () => {
    expect(getProjectById(projects, 'missing')).toBeUndefined()
  })
})

describe('getProjectsByMember', () => {
  it('returns the projects of the given member', () => {
    expect(getProjectsByMember(projects, 'hamed')).toEqual([shop, api])
  })

  it('returns an empty list for a member with no projects', () => {
    expect(getProjectsByMember(projects, 'shayan')).toEqual([])
  })
})

describe('getUsedTags', () => {
  it('returns the used tags in the order of TAGS', () => {
    expect(getUsedTags(projects)).toEqual([
      'React',
      'TypeScript',
      'CSS',
      'Node.js',
    ])
  })
})

describe('getUsedMemberSlugs', () => {
  it('returns each member slug once', () => {
    expect(getUsedMemberSlugs(projects)).toEqual(['fatemeh', 'hamed', 'rozhin'])
  })
})

describe('validateProjectsSearch', () => {
  it('turns a number q into a string', () => {
    expect(validateProjectsSearch({ q: 123 }).q).toBe('123')
  })

  it('keeps spaces inside q', () => {
    expect(validateProjectsSearch({ q: 'team site' }).q).toBe('team site')
  })

  it('turns a q of only spaces into undefined', () => {
    expect(validateProjectsSearch({ q: '   ' }).q).toBeUndefined()
  })

  it('matches the tag "react" to "React"', () => {
    expect(validateProjectsSearch({ tag: 'react' }).tag).toBe('React')
  })

  it('matches the tag " React " to "React"', () => {
    expect(validateProjectsSearch({ tag: ' React ' }).tag).toBe('React')
  })

  it('turns an unknown tag into undefined', () => {
    expect(validateProjectsSearch({ tag: 'Banana' }).tag).toBeUndefined()
  })

  it('turns a member that is not a string into undefined', () => {
    expect(validateProjectsSearch({ member: 42 }).member).toBeUndefined()
  })
})

describe('parseProjectDate', () => {
  it('returns a Date for "2026-12"', () => {
    expect(parseProjectDate('2026-12')).toBeInstanceOf(Date)
  })

  it('returns undefined for an empty string', () => {
    expect(parseProjectDate('')).toBeUndefined()
  })

  it('returns undefined for "2026-13"', () => {
    expect(parseProjectDate('2026-13')).toBeUndefined()
  })
})
