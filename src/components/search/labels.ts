import type { Language } from '../../i18n/language'
import type { SearchCategory } from '../../lib/siteSearchIndex'

export const categoryLabels: Record<
  Language,
  Record<SearchCategory, string>
> = {
  fa: {
    page: 'صفحه',
    post: 'نوشته',
    member: 'عضو',
    project: 'پروژه',
  },
  en: {
    page: 'Page',
    post: 'Post',
    member: 'Member',
    project: 'Project',
  },
}
