import type { Member } from '../types/types'

export function getMemberBySlug(
  members: readonly Member[],
  slug: string,
): Member | undefined {
  return members.find((member) => member.slug === slug)
}

export function getFirstName(name: string): string {
  return name.split(' ')[0]
}

export function validateTeamSearch(search: Record<string, unknown>): {
  available?: boolean
} {
  return search.available === true ? { available: true } : {}
}

export function getVisibleMembers(
  members: readonly Member[],
  availableOnly: boolean,
): readonly Member[] {
  return availableOnly ? members.filter((member) => member.available) : members
}
