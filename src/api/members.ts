import type { Language } from '../i18n/language'
import type { Experience, Member } from '../types/types'
import { fetchJson } from './client'
import { isRecord, keepValidData } from './validation'

const MEMBERS_FILE = 'members.json'

function isExperience(value: unknown): value is Experience {
  return (
    isRecord(value) &&
    typeof value.title === 'string' &&
    typeof value.company === 'string' &&
    typeof value.startDate === 'string' &&
    (value.endDate === undefined || typeof value.endDate === 'string') &&
    typeof value.description === 'string'
  )
}

function isMemberLinks(value: unknown): value is Member['links'] {
  return (
    isRecord(value) &&
    typeof value.email === 'string' &&
    typeof value.github === 'string' &&
    (value.linkedin === undefined || typeof value.linkedin === 'string')
  )
}

export function isMember(value: unknown): value is Member {
  return (
    isRecord(value) &&
    typeof value.available === 'boolean' &&
    typeof value.slug === 'string' &&
    value.slug.trim().length > 0 &&
    typeof value.name === 'string' &&
    typeof value.position === 'string' &&
    typeof value.duty === 'string' &&
    typeof value.about === 'string' &&
    Array.isArray(value.skills) &&
    value.skills.every((skill) => typeof skill === 'string') &&
    Array.isArray(value.experience) &&
    value.experience.every(isExperience) &&
    isMemberLinks(value.links) &&
    typeof value.photo === 'string' &&
    typeof value.resumeUrl === 'string'
  )
}

export async function getMembers(language: Language): Promise<Member[]> {
  const fileName = `${language}/${MEMBERS_FILE}`
  const rawMembers = await fetchJson(fileName, { expectArray: true })
  const seenSlugs = new Set<string>()

  function isUniqueMember(value: unknown): value is Member {
    if (!isMember(value) || seenSlugs.has(value.slug)) {
      return false
    }

    seenSlugs.add(value.slug)
    return true
  }

  return keepValidData(rawMembers, isUniqueMember, fileName)
}
