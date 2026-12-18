import type { Language } from '../i18n/language'

export const teamEmail = 'Fourfold.dev@gmail.com'

export const team: Record<
  Language,
  { name: string; headline: string; description: string }
> = {
  fa: {
    name: 'فورفولد',
    headline: 'چهار توسعه‌دهنده، یک تیم',
    description:
      'با اعضای تیم آشنا شوید، پروژه‌هایمان را ببینید و نوشته‌هایمان را بخوانید.',
  },
  en: {
    name: 'Fourfold',
    headline: 'Four developers, one team',
    description: 'Meet the team, see our projects and read our posts.',
  },
}

export const homePortraits = [
  {
    slug: 'shayan',
    width: 700,
    height: 819,
    source: 'MemberPage.tsx',
    code: [
      'const { slug } = memberRoute.useParams()',
      'const membersState = useMembers()',
      '',
      'const member = getMemberBySlug(members, slug)',
      'if (!member) return <NotFoundPage />',
    ].join('\n'),
  },
  {
    slug: 'fatemeh',
    width: 503,
    height: 860,
    source: 'projects.ts',
    code: [
      'export type ProjectsSearch = {',
      '  q?: string',
      '  member?: string',
      '  tag?: Tag',
      '}',
    ].join('\n'),
  },
  {
    slug: 'hamed',
    width: 571,
    height: 860,
    source: 'siteSearch.ts',
    code: [
      'const phrase = normalize(query)',
      'if (!phrase) return items.filter(',
      "  ({ category }) => category === 'page',",
      ')',
    ].join('\n'),
  },
  {
    slug: 'rozhin',
    width: 587,
    height: 860,
    source: 'router.ts',
    code: [
      'const memberRoute = createRoute({',
      '  getParentRoute: () => rootRoute,',
      "  path: '/team/$slug',",
      '  component: MemberPage,',
      '})',
    ].join('\n'),
  },
]
