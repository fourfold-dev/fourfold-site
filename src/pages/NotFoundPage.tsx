import { Link, useLocation, useRouter } from '@tanstack/react-router'
import { useLayoutEffect, useRef } from 'react'
import { navigationLabels } from '../data/navigation'
import { arrows, locales, useLanguage, type Language } from '../i18n/language'
import './NotFoundPage.css'

const fa = {
  status: (code: string) => `خطای ${code}`,
  titleStart: 'این صفحه',
  titleEmphasis: 'پیدا نشد.',
  description:
    'ممکنه آدرس اشتباه باشه یا نوشته، پروژه یا پروفایلی که دنبالش هستی دیگه در این آدرس در دسترس نباشه.',
  actions: 'مسیرهای پیشنهادی',
  backHome: 'بازگشت به خانه',
  backToBlog: 'بازگشت به وبلاگ',
  meetTeam: 'آشنایی با تیم',
  siteSections: 'بخش‌های سایت',
}

const en: typeof fa = {
  status: (code: string) => `Error ${code}`,
  titleStart: 'This page',
  titleEmphasis: 'was not found.',
  description:
    'The address may be wrong, or the post, project or profile you are looking for is no longer at this address.',
  actions: 'Suggested pages',
  backHome: 'Back to home',
  backToBlog: 'Back to the blog',
  meetTeam: 'Meet the team',
  siteSections: 'Site sections',
}

const translations: Record<Language, typeof fa> = { fa, en }

export default function NotFoundPage() {
  const { language } = useLanguage()
  const labels = translations[language]
  const pages = navigationLabels[language]
  const arrow = arrows[language]
  const numberFormat = new Intl.NumberFormat(locales[language])
  const pathname = useLocation({ select: (location) => location.pathname })
  const router = useRouter()
  const headingRef = useRef<HTMLHeadingElement>(null)

  useLayoutEffect(() => {
    // Keep the browser's normal focus order when the error is the first page.
    return router.subscribe('onRendered', ({ fromLocation, pathChanged }) => {
      if (fromLocation && pathChanged) {
        headingRef.current?.focus({ preventScroll: true })
      }
    })
  }, [router])

  return (
    <main className="not-found-page">
      <section className="not-found-page__intro">
        <p className="not-found-page__status">
          {labels.status(numberFormat.format(404))}
        </p>
        <h1 ref={headingRef} tabIndex={-1}>
          {labels.titleStart} <em>{labels.titleEmphasis}</em>
        </h1>
        <p className="not-found-page__description">{labels.description}</p>
        <nav className="not-found-page__actions" aria-label={labels.actions}>
          <Link className="not-found-page__primary" to="/">
            {labels.backHome} <span aria-hidden="true">{arrow.forward}</span>
          </Link>
          {pathname.startsWith('/blog/') ? (
            <Link className="not-found-page__secondary" to="/blog">
              {labels.backToBlog}
            </Link>
          ) : (
            <Link className="not-found-page__secondary" to="/team">
              {labels.meetTeam}
            </Link>
          )}
        </nav>
      </section>

      <div className="not-found-page__terminal" dir="ltr">
        <p className="not-found-page__prompt" lang="en">
          fourfold / navigation
        </p>
        <p>
          <span aria-hidden="true">$ </span>
          <code>
            open <bdi>{pathname}</bdi>
          </code>
        </p>
        <p className="not-found-page__error" lang="en">
          404: Page not found
        </p>
        <p aria-hidden="true">
          <span>$ </span>
          <code>ls /</code>
        </p>
        <ul aria-label={labels.siteSections}>
          <li>
            <Link to="/team">{pages.team}</Link>
          </li>
          <li>
            <Link to="/projects">{pages.projects}</Link>
          </li>
          <li>
            <Link to="/blog">{pages.blog}</Link>
          </li>
        </ul>
        <div className="not-found-page__number" aria-hidden="true">
          404
        </div>
      </div>
    </main>
  )
}
