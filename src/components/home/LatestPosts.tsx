import { Link } from '@tanstack/react-router'
import { getMemberBySlug } from '../../lib/members.ts'
import { getSortedPosts } from '../../lib/posts.ts'
import { usePosts } from '../../lib/usePosts.ts'
import type { Member } from '../../types/types.ts'
import Chip from '../ui/Chip.tsx'

const postDateFormat = new Intl.DateTimeFormat('fa-IR', {
  dateStyle: 'medium',
  timeZone: 'UTC',
})

export default function LatestPosts({ members }: { members: Member[] }) {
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
        <h2 id="home-posts-title">آخرین نوشته‌ها</h2>
        <Link to="/blog" className="home-posts__all">
          همهٔ نوشته‌ها <span aria-hidden="true">←</span>
        </Link>
      </header>

      {state.status === 'loading' ? (
        <p role="status">در حال بارگذاری نوشته‌ها…</p>
      ) : state.status === 'error' ? (
        <p role="alert">بارگذاری نوشته‌ها با خطا روبه‌رو شد.</p>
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
                <bdi className="home-posts__title">{title}</bdi>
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
