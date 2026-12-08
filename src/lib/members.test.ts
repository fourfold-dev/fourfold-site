import { describe, expect, it } from 'vitest'
import type { Member } from '../types/types'
import { getMemberBySlug } from './members'

// Fills every required field, so each fake member only shows what matters
function makeMember(fields: Partial<Member>): Member {
  return {
    slug: 'member',
    name: 'Member',
    position: '',
    duty: '',
    about: '',
    skills: [],
    experience: [],
    links: { email: '', github: '' },
    photo: '',
    resumeUrl: '',
    available: false,

    ...fields,
  }
}

const rozhin = makeMember({ slug: 'rozhin', name: 'Rozhin', available: true })
const hamed = makeMember({ slug: 'hamed', name: 'Hamed', available: true })

const members = [rozhin, hamed]

describe('getMemberBySlug', () => {
  it('returns the member with the given slug', () => {
    expect(getMemberBySlug(members, 'hamed')).toBe(hamed)
  })

  it('returns undefined for an unknown slug', () => {
    expect(getMemberBySlug(members, 'missing')).toBeUndefined()
  })
})
