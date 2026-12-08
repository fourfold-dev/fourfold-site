import { Link } from '@tanstack/react-router'
import {
  arrows,
  locales,
  useLanguage,
  type Language,
} from '../../i18n/language.ts'
import { getMemberBySlug } from '../../lib/members.ts'
import { getSortedPosts } from '../../lib/posts.ts'
import { usePosts } from '../../lib/usePosts.ts'
import type { Member } from '../../types/types.ts'
import Chip from '../ui/Chip.tsx'

const fa = {
  title: 'آخرین نوشته‌ها',
  allPosts: 'همهٔ نوشته‌ها',
  loading: 'در حال بارگذاری نوشته‌ها…',
  error: 'بارگذاری نوشته‌ها با خطا روبه‌رو شد.',
}

const en: typeof fa = {
  title: 'Latest posts',
  allPosts: 'All posts',
  loading: 'Loading posts…',
  error: 'Could not load the posts.',
}

const translations: Record<Language, typeof fa> = { fa, en }

export default function LatestPosts({ members }: { members: Member[] }) {
  const { language } = useLanguage()
  const labels = translations[language]
  const arrow = arrows[language]
  const postDateFormat = new Intl.DateTimeFormat(locales[language], {
    calendar: 'gregory',
    dateStyle: 'medium',
    timeZone: 'UTC',
  })
  const state = usePosts()
  const seenAuthors = new Set<string>()

  const sortedPosts =
    state.status === 'success' ? getSortedPosts(state.posts) : []
  const latestPosts = sortedPosts.filter((post) => {
    if (seenAuthors.has(post.author)) return false

    seenAuthors.add(post.author)
    return true
  })

  if (state.status === 'success' && latestPosts.length === 0) return null
  return (
    <section
      className="site-container home-posts"
      aria-labelledby="home-posts-title"
    >
      <header className="home-posts__heading">
        <h2 id="home-posts-title">{labels.title}</h2>
        <Link to="/blog" className="home-posts__all">
          {labels.allPosts} <span aria-hidden="true">{arrow.forward}</span>
        </Link>
      </header>

      {state.status === 'loading' ? (
        <p role="status">{labels.loading}</p>
      ) : state.status === 'error' ? (
        <p role="alert">{labels.error}</p>
      ) : (
        <ul className="home-posts__list" role="list">
          {latestPosts.map(({ slug, title, author, date, category }) => (
            <li key={slug}>
              <Link
                to="/blog/$slug"
                params={{ slug }}
                className="home-posts__row"
                data-author={author}
              >
                <span className="home-posts__title">{title}</span>
                <span className="home-posts__meta">
                  <bdi>{getMemberBySlug(members, author)?.name ?? author}</bdi>
                  <time dateTime={date}>
                    {postDateFormat.format(new Date(date))}
                  </time>
                </span>
                {category && (
                  <span className="home-posts__category">
                    <Chip>{category}</Chip>
                  </span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
