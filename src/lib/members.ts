import type { Member } from '../types/types'

export function getMemberBySlug(
  members: readonly Member[],
  slug: string,
): Member | undefined {
  return members.find((member) => member.slug === slug)
}
