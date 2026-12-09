import { describe, expect, it } from 'vitest'
import type { Member } from '../types/types'
import {
  getFirstName,
  getMemberBySlug,
  getVisibleMembers,
  validateTeamSearch,
} from './members'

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

describe('validateTeamSearch', () => {
  it('keeps the enabled availability filter', () => {
    expect(validateTeamSearch({ available: true })).toEqual({ available: true })
  })

  it.each([undefined, false, 'false', 'yes', 1, [['true']]])(
    'leaves the filter off for %j',
    (available) => {
      expect(validateTeamSearch({ available }).available).toBeUndefined()
    },
  )
})

describe('getVisibleMembers', () => {
  const unavailable = makeMember({ slug: 'unavailable' })
  const team = [rozhin, unavailable, hamed]

  it('keeps only available members in their original order', () => {
    expect(getVisibleMembers(team, true)).toEqual([rozhin, hamed])
  })

  it('restores all members when the filter is cleared', () => {
    expect(getVisibleMembers(team, false)).toEqual(team)
  })

  it('returns no results when no members are available', () => {
    expect(getVisibleMembers([unavailable], true)).toEqual([])
  })
})

describe('getFirstName', () => {
  it('returns the first word of a Persian name', () => {
    expect(getFirstName('فاطمه طیبی سالار')).toBe('فاطمه')
  })

  it('returns the first word of an English name', () => {
    expect(getFirstName('Fatemeh Tayebi Salar')).toBe('Fatemeh')
  })

  it('keeps a half-space in the last name out of the first name', () => {
    expect(getFirstName('شایان خوش‌نیت')).toBe('شایان')
  })

  it('returns a single-word name as it is', () => {
    expect(getFirstName('Hamed')).toBe('Hamed')
  })
})
