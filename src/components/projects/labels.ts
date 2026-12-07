import type { ProjectKind } from '../../types/types'

// Shared by every component that shows a project's kind.
// Record<ProjectKind, string> makes TypeScript fail if a kind has no label.
export const kindLabels: Record<ProjectKind, string> = {
  'Team project': 'پروژهٔ تیمی',
  'Gang of Forty': 'Gang of Forty',
  'Personal project': 'پروژهٔ شخصی',
}
