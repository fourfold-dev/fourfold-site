import { Link, useLocation, useRouter } from '@tanstack/react-router'
import { useLayoutEffect, useRef } from 'react'
import './NotFoundPage.css'

export default function NotFoundPage() {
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
    <main className="not-found-page" lang="fa" dir="rtl">
      <section className="not-found-page__intro">
        <p className="not-found-page__status">خطای ۴۰۴</p>
        <h1 ref={headingRef} tabIndex={-1}>
          این صفحه <em>پیدا نشد.</em>
        </h1>
        <p className="not-found-page__description">
          ممکنه آدرس اشتباه باشه یا نوشته، پروژه یا پروفایلی که دنبالش هستی دیگه
          در این آدرس در دسترس نباشه.
        </p>
        <nav className="not-found-page__actions" aria-label="مسیرهای پیشنهادی">
          <Link className="not-found-page__primary" to="/">
            بازگشت به خانه <span aria-hidden="true">←</span>
          </Link>
          {pathname.startsWith('/blog/') ? (
            <Link className="not-found-page__secondary" to="/blog">
              بازگشت به وبلاگ
            </Link>
          ) : (
            <Link className="not-found-page__secondary" to="/team">
              آشنایی با تیم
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
        <ul aria-label="بخش‌های سایت">
          <li>
            <Link to="/team">اعضا</Link>
          </li>
          <li>
            <Link to="/projects">پروژه‌ها</Link>
          </li>
          <li>
            <Link to="/blog">وبلاگ</Link>
          </li>
        </ul>
        <div className="not-found-page__number" aria-hidden="true">
          404
        </div>
      </div>
    </main>
  )
}
