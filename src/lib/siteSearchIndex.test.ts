import { describe, expect, it } from 'vitest'
import type { Member, Project } from '../types/types'
import { indexMembers, indexProjects } from './siteSearchIndex'

const member: Member = {
  slug: 'shayan',
  name: 'Shayan',
  position: 'Frontend developer',
  duty: '',
  about: '',
  skills: ['React', 'CSS'],
  experience: [],
  links: { email: '', github: '' },
  photo: '',
  resumeUrl: '',
  available: false,
}

const project: Project = {
  id: 'online-shop',
  title: 'Online Shop',
  subtitle: '',
  description: '',
  problem: '',
  solution: '',
  learned: [],
  tags: ['React', 'Docker'],
  collaborators: [],
  kind: 'Team project',
  date: '',
}

describe('indexMembers', () => {
  it('turns each member into a member item with a link to their page', () => {
    const [item] = indexMembers([member])
    expect(item.title).toBe('Shayan')
    expect(item.category).toBe('member')
    expect(item.destination).toEqual({
      to: '/team/$slug',
      params: { slug: 'shayan' },
    })
  })

  it('adds the position and skills as keywords', () => {
    const [item] = indexMembers([member])
    expect(item.keywords).toContain('Frontend developer')
    expect(item.keywords).toContain('React')
    expect(item.keywords).toContain('CSS')
  })
})

describe('indexProjects', () => {
  it('turns each project into a project item with a link to its page', () => {
    const [item] = indexProjects([project])
    expect(item.title).toBe('Online Shop')
    expect(item.category).toBe('project')
    expect(item.destination).toEqual({
      to: '/projects/$id',
      params: { id: 'online-shop' },
    })
  })

  it('adds the tags as keywords', () => {
    const [item] = indexProjects([project])
    expect(item.keywords).toContain('React')
    expect(item.keywords).toContain('Docker')
  })
})
