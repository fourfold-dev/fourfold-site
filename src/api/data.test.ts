import { describe, expect, it } from 'vitest'
import enMembersText from '../../public/api/en/members.json?raw'
import enPostsText from '../../public/api/en/posts.json?raw'
import enProjectsText from '../../public/api/en/projects.json?raw'
import membersText from '../../public/api/fa/members.json?raw'
import postsText from '../../public/api/fa/posts.json?raw'
import projectsText from '../../public/api/fa/projects.json?raw'
import { homePortraits } from '../data/team'
import type { Post } from '../types/types'
import { isMember } from './members'
import { isPost } from './posts'
import { isProject } from './projects'

// Reads the real data files, so a mistake in the JSON fails the tests
const projects: unknown[] = JSON.parse(projectsText)
const members: { slug: string }[] = JSON.parse(membersText)
const posts: Post[] = JSON.parse(postsText)
const memberSlugs = members.map((member) => member.slug)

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
    const unknown = projects
      .filter(isProject)
      .flatMap((project) => project.collaborators)
      .filter((slug) => !memberSlugs.includes(slug))
    expect(unknown).toEqual([])
  })
})

describe('posts.json', () => {
  it('every post slug is unique', () => {
    const slugs = posts.map((post) => post.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
  })

  it('every post author exists in members.json', () => {
    const unknown = posts
      .map((post) => post.author)
      .filter((slug) => !memberSlugs.includes(slug))
    expect(unknown).toEqual([])
  })

  it('every post date is a valid date', () => {
    const invalid = posts
      .map((post) => post.date)
      .filter((date) => Number.isNaN(new Date(date).getTime()))
    expect(invalid).toEqual([])
  })
})

describe('team.ts', () => {
  it('every home portrait slug exists in members.json', () => {
    const unknown = homePortraits
      .map((portrait) => portrait.slug)
      .filter((slug) => !memberSlugs.includes(slug))
    expect(unknown).toEqual([])
  })
})

const data: Record<
  'projects' | 'members' | 'posts',
  { fa: unknown[]; en: unknown[] }
> = {
  projects: {
    fa: JSON.parse(projectsText),
    en: JSON.parse(enProjectsText),
  },
  members: {
    fa: JSON.parse(membersText),
    en: JSON.parse(enMembersText),
  },
  posts: {
    fa: JSON.parse(postsText),
    en: JSON.parse(enPostsText),
  },
}

function withoutText<T extends object>(items: T[], textFields: string[]) {
  return items.map((item) =>
    Object.fromEntries(
      Object.entries(item).filter(([key]) => !textFields.includes(key)),
    ),
  )
}

describe('fa and en data', () => {
  it('every project in fa and en passes isProject', () => {
    expect(data.projects.fa.filter((item) => !isProject(item))).toEqual([])
    expect(data.projects.en.filter((item) => !isProject(item))).toEqual([])
  })

  it('every member in fa and en passes isMember', () => {
    expect(data.members.fa.filter((item) => !isMember(item))).toEqual([])
    expect(data.members.en.filter((item) => !isMember(item))).toEqual([])
  })

  it('every post in fa and en passes isPost', () => {
    expect(data.posts.fa.filter((item) => !isPost(item))).toEqual([])
    expect(data.posts.en.filter((item) => !isPost(item))).toEqual([])
  })

  it('projects differ only in text fields', () => {
    const textFields = [
      'subtitle',
      'description',
      'problem',
      'solution',
      'learned',
    ]
    expect(withoutText(data.projects.en.filter(isProject), textFields)).toEqual(
      withoutText(data.projects.fa.filter(isProject), textFields),
    )
  })

  it('members differ only in text fields', () => {
    const textFields = ['name', 'position', 'duty', 'about', 'experience']
    const fa = data.members.fa.filter(isMember)
    const en = data.members.en.filter(isMember)
    expect(withoutText(en, textFields)).toEqual(withoutText(fa, textFields))
    expect(
      en.map((member) =>
        member.experience.map(({ startDate, endDate }) => ({
          startDate,
          endDate,
        })),
      ),
    ).toEqual(
      fa.map((member) =>
        member.experience.map(({ startDate, endDate }) => ({
          startDate,
          endDate,
        })),
      ),
    )
  })

  it('posts differ only in text fields', () => {
    const textFields = ['title', 'description', 'body', 'category']
    expect(withoutText(data.posts.en.filter(isPost), textFields)).toEqual(
      withoutText(data.posts.fa.filter(isPost), textFields),
    )
  })
})
