import { describe, expect, it } from 'vitest'
import membersText from '../../public/api/members.json?raw'
import postsText from '../../public/api/posts.json?raw'
import projectsText from '../../public/api/projects.json?raw'
import { homePortraits } from '../data/team'
import type { Post } from '../types/types'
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
