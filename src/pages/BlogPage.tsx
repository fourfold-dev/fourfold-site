import { Link } from '@tanstack/react-router'
import { arrows, locales, useLanguage, type Language } from '../i18n/language'
import { getMemberBySlug } from '../lib/members'
import { getReadingMinutes, getSortedPosts } from '../lib/posts'
import { parseProjectDate } from '../lib/projects'
import { useMembers } from '../lib/useMembers'
import { usePosts } from '../lib/usePosts'
import type { Member, Post } from '../types/types'

import './BlogIndex.css'

const fa = {
  eyebrow: 'وبلاگ · نوشته‌های تیم',
  titleStart: 'یادداشت‌هایی',
  titleEmphasis: 'از مسیر ساخت',
  loading: 'در حال بارگذاری نوشته‌ها…',
  error: 'بارگذاری نوشته‌ها با خطا روبه‌رو شد.',
  latest: 'تازه‌ترین نوشته',
  empty: 'هنوز نوشته‌ای منتشر نشده است.',
  olderPosts: 'نوشته‌های قبلی',
  writtenBy: 'نوشتهٔ',
  minutesOne: (count: string) => `${count} دقیقه مطالعه`,
  minutesOther: (count: string) => `${count} دقیقه مطالعه`,
}

const en: typeof fa = {
  eyebrow: 'Blog · Team writing',
  titleStart: 'Notes',
  titleEmphasis: 'from the making',
  loading: 'Loading posts…',
  error: 'Could not load the posts.',
  latest: 'Latest post',
  empty: 'No posts published yet.',
  olderPosts: 'Earlier posts',
  writtenBy: 'By',
  minutesOne: (count: string) => `${count} minute read`,
  minutesOther: (count: string) => `${count} minutes read`,
}

const translations: Record<Language, typeof fa> = { fa, en }

function PostTiming({ post }: { post: Post }) {
  const { language } = useLanguage()
  const labels = translations[language]
  const numberFormat = new Intl.NumberFormat(locales[language])
  const dateFormat = new Intl.DateTimeFormat(locales[language], {
    calendar: 'gregory',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })
  const postDate = parseProjectDate(post.date)
  const minutes = getReadingMinutes(post.body)

  return (
    <span>
      <time dateTime={post.date}>
        {postDate ? dateFormat.format(postDate) : post.date}
      </time>
      {' · '}
      {minutes === 1
        ? labels.minutesOne(numberFormat.format(minutes))
        : labels.minutesOther(numberFormat.format(minutes))}
    </span>
  )
}

function AuthorLink({ post, member }: { post: Post; member?: Member }) {
  return (
    <Link
      className="blog-index__author"
      to="/team/$slug"
      params={{ slug: post.author }}
    >
      <bdi>{member?.name || post.author}</bdi>
    </Link>
  )
}

export default function BlogPage() {
  const { language } = useLanguage()
  const labels = translations[language]
  const arrow = arrows[language]
  const sectionNumber = new Intl.NumberFormat(locales[language], {
    minimumIntegerDigits: 2,
  })
  const membersState = useMembers()
  const members = membersState.status === 'success' ? membersState.members : []
  const state = usePosts()
  const [latest, ...olderPosts] =
    state.status === 'success' ? getSortedPosts(state.posts) : []
  const latestAuthor = latest && getMemberBySlug(members, latest.author)

  return (
    <section className="site-container blog-index" aria-labelledby="blog-title">
      <header className="blog-index__heading">
        <p>
          {sectionNumber.format(4)} · {labels.eyebrow}
        </p>
        <h1 id="blog-title">
          {labels.titleStart} <span>{labels.titleEmphasis}</span>
        </h1>
      </header>

      {state.status === 'loading' ? (
        <p role="status">{labels.loading}</p>
      ) : state.status === 'error' ? (
        <p role="alert">{labels.error}</p>
      ) : latest ? (
        <article className="blog-index__featured">
          <div className="blog-index__featured-copy">
            <p className="blog-index__latest">
              {labels.latest}
              {latest.category && ` · ${latest.category}`}
            </p>
            <h2>
              <Link
                className="blog-index__post-link"
                to="/blog/$slug"
                params={{ slug: latest.slug }}
              >
                {latest.title}
              </Link>
            </h2>
            <p className="blog-index__description">{latest.description}</p>
            <div className="blog-index__byline" data-author={latest.author}>
              {latestAuthor?.photo && (
                <img src={latestAuthor.photo} alt="" width="36" height="36" />
              )}
              <div>
                <AuthorLink post={latest} member={latestAuthor} />
                {' · '}
                <PostTiming post={latest} />
              </div>
            </div>
          </div>
          <div className="blog-index__terminal" dir="ltr" aria-hidden="true">
            <span>
              <b>$</b> open /blog
            </span>
            <span>
              <b>›</b> load posts
            </span>
            <span>
              <b>›</b> sort by date
            </span>
            <span>
              <b>›</b> /blog/{latest.slug}
            </span>
            <span>
              <b>✓</b> post ready
            </span>
          </div>
        </article>
      ) : (
        <p>{labels.empty}</p>
      )}

      {olderPosts.length > 0 && (
        <ul className="blog-index__list" aria-label={labels.olderPosts}>
          {olderPosts.map((post) => (
            <li className="blog-index__row" key={post.slug}>
              <div className="blog-index__row-meta">
                <PostTiming post={post} />
                {post.category && (
                  <span className="blog-index__chip">{post.category}</span>
                )}
              </div>
              <div className="blog-index__row-copy" data-author={post.author}>
                <h2>
                  <Link
                    className="blog-index__post-link"
                    to="/blog/$slug"
                    params={{ slug: post.slug }}
                  >
                    {post.title}
                  </Link>
                </h2>
                <p className="blog-index__description">{post.description}</p>
                <p className="blog-index__row-author">
                  {labels.writtenBy}{' '}
                  <AuthorLink
                    post={post}
                    member={getMemberBySlug(members, post.author)}
                  />
                  <span className="blog-index__arrow" aria-hidden="true">
                    {arrow.forward}
                  </span>
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
