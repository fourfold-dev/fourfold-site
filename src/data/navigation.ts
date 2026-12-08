import type { Language } from '../i18n/language'

export const navigation = [
  { key: 'home', to: '/' },
  { key: 'team', to: '/team' },
  { key: 'projects', to: '/projects' },
  { key: 'blog', to: '/blog' },
] as const

export type NavigationKey = (typeof navigation)[number]['key']

export const navigationLabels: Record<
  Language,
  Record<NavigationKey, string>
> = {
  fa: {
    home: 'خانه',
    team: 'اعضا',
    projects: 'پروژه‌ها',
    blog: 'وبلاگ',
  },
  en: {
    home: 'Home',
    team: 'Team',
    projects: 'Projects',
    blog: 'Blog',
  },
}
