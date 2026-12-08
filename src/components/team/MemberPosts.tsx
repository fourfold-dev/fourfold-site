import { Link } from '@tanstack/react-router'
import { locales, useLanguage, type Language } from '../../i18n/language'
import { getSortedPosts } from '../../lib/posts'
import { parseProjectDate } from '../../lib/projects'
import { usePosts } from '../../lib/usePosts'
import Card from '../ui/Card'

const fa = {
  title: 'نوشته‌ها',
  loading: 'در حال بارگذاری نوشته‌ها…',
  error: 'بارگذاری نوشته‌ها با خطا روبه‌رو شد.',
  empty: 'هنوز نوشته‌ای از این عضو منتشر نشده است.',
}

const en: typeof fa = {
  title: 'Posts',
  loading: 'Loading posts…',
  error: 'Could not load the posts.',
  empty: 'This member has not published any posts yet.',
}

const translations: Record<Language, typeof fa> = { fa, en }

export default function MemberPosts({ slug }: { slug: string }) {
  const { language } = useLanguage()
  const labels = translations[language]
  const dateFormat = new Intl.DateTimeFormat(locales[language], {
    calendar: 'gregory',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })
  const state = usePosts()
  const posts =
    state.status === 'success'
      ? getSortedPosts(state.posts).filter((post) => post.author === slug)
      : []

  function formatPostDate(date: string) {
    const parsed = parseProjectDate(date)
    return parsed ? dateFormat.format(parsed) : date
  }

  return (
    <section className="member-resume__section" aria-labelledby="resume-posts">
      <h2 id="resume-posts">{labels.title}</h2>
      {state.status === 'loading' ? (
        <p role="status">{labels.loading}</p>
      ) : state.status === 'error' ? (
        <p role="alert">{labels.error}</p>
      ) : posts.length === 0 ? (
        <p>{labels.empty}</p>
      ) : (
        <ul className="member-resume__work-list">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link
                className="member-resume__work-link"
                to="/blog/$slug"
                params={{ slug: post.slug }}
                aria-labelledby={`resume-post-${post.slug}`}
              >
                <Card>
                  <h3 id={`resume-post-${post.slug}`}>{post.title}</h3>
                  <p>{post.description}</p>
                  <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                </Card>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
