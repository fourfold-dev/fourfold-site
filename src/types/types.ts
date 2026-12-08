export type Experience = {
  title: string
  company: string
  startDate: string
  endDate?: string
  description: string
}

export type Member = {
  available: boolean
  slug: string
  name: string
  position: string
  duty: string
  about: string
  skills: string[]
  experience: Experience[]
  links: { email: string; github: string; linkedin?: string }
  photo: string
  resumeUrl: string
}

export const TAGS = [
  'React',
  'TypeScript',
  'Router',
  'Docker',
  'CSS',
  'JavaScript',
  'Tailwind',
  'Node.js',
  'Python',
  'Java',
  'WordPress',
] as const
export type Tag = (typeof TAGS)[number]

export const PROJECT_KINDS = [
  'Team project',
  'Gang of Forty',
  'Personal project',
] as const
export type ProjectKind = (typeof PROJECT_KINDS)[number]

export type Project = {
  id: string
  title: string
  subtitle: string
  description: string
  problem: string
  solution: string
  learned: string[]
  tags: Tag[]
  collaborators: string[]
  liveUrl?: string
  repoUrl?: string
  kind: ProjectKind
  date: string
  duration?: string
  featured?: boolean
}

export type Post = {
  slug: string
  title: string
  description: string
  body: string[]
  author: string
  category?: string
  date: string
}
