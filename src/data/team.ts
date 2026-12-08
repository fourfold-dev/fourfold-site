import type { Language } from '../i18n/language'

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
  { slug: 'shayan', width: 700, height: 819 },
  { slug: 'fatemeh', width: 503, height: 860 },
  { slug: 'hamed', width: 571, height: 860 },
  { slug: 'rozhin', width: 587, height: 860 },
]
