export type Experience = {
  title: string
  company: string
  startDate: string
  endDate?: string
  description: string
}

export type Member = {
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

type Tag = 'React' | 'TypeScript' | 'Vite' | 'Router' | 'Docker' | 'CSS'

export type Project = {
  id: string
  title: string
  description: string
  problem: string
  solution: string
  learned: string[]
  tags: Tag[]
  collaborators: string[]
  liveUrl?: string
  repoUrl?: string
}

export type Post = {
  slug: string
  title: string
  description: string
  body: string[]
  author: string
  date: string
}
