import type { Member, Post, Project } from '../types/types'
import { navigation, navigationLabels } from '../data/navigation'
import { getSortedPosts } from './posts'

type SearchDestination =
  | { to: (typeof navigation)[number]['to'] }
  | { to: '/blog/$slug'; params: { slug: string } }
  | { to: '/team/$slug'; params: { slug: string } }
  | { to: '/projects/$id'; params: { id: string } }

export type SiteSearchItem = {
  title: string
  category: 'صفحه' | 'نوشته' | 'عضو' | 'پروژه'
  keywords?: string
  destination: SearchDestination
}

export const searchPages: SiteSearchItem[] = navigation.map(({ key, to }) => ({
  title: navigationLabels.fa[key],
  category: 'صفحه',
  destination: { to },
}))

export function indexPosts(posts: Post[]): SiteSearchItem[] {
  return getSortedPosts(posts).map((post) => ({
    title: post.title,
    category: 'نوشته',
    keywords: [post.description, post.category, post.slug].join(' '),
    destination: { to: '/blog/$slug', params: { slug: post.slug } },
  }))
}

export function indexMembers(members: Member[]): SiteSearchItem[] {
  return members.map((member) => ({
    title: member.name,
    category: 'عضو',
    keywords: [
      member.slug,
      member.position,
      member.duty,
      ...member.skills,
    ].join(' '),
    destination: { to: '/team/$slug', params: { slug: member.slug } },
  }))
}

export function indexProjects(projects: Project[]): SiteSearchItem[] {
  return projects.map((project) => ({
    title: project.title,
    category: 'پروژه',
    keywords: [
      project.id,
      project.subtitle,
      project.description,
      ...project.tags,
    ].join(' '),
    destination: { to: '/projects/$id', params: { id: project.id } },
  }))
}
