import { getRouteApi, Link } from '@tanstack/react-router'
import { arrows, locales, useLanguage, type Language } from '../i18n/language'
import { getMemberBySlug } from '../lib/members'
import { getOtherPosts, getPostBySlug, getReadingMinutes } from '../lib/posts'
import { parseProjectDate } from '../lib/projects'
import { useMembers } from '../lib/useMembers'
import { usePosts } from '../lib/usePosts'
import type { Member, Post } from '../types/types'
import NotFoundPage from './NotFoundPage'
import './Blog.css'

const fa = {
  author: 'نویسنده:',
  minutesOne: (count: string) => `${count} دقیقه مطالعه`,
  minutesOther: (count: string) => `${count} دقیقه مطالعه`,
  otherPosts: 'نوشته‌های دیگر',
  loading: 'در حال بارگذاری نوشته‌ها…',
  error: 'بارگذاری نوشته‌ها با خطا روبه‌رو شد.',
  breadcrumb: 'مسیر صفحه',
  blog: 'وبلاگ',
}

const en: typeof fa = {
  author: 'Author:',
  minutesOne: (count: string) => `${count} minute read`,
  minutesOther: (count: string) => `${count} minutes read`,
  otherPosts: 'Other posts',
  loading: 'Loading posts…',
  error: 'Could not load the posts.',
  breadcrumb: 'Breadcrumb',
  blog: 'Blog',
}

const translations: Record<Language, typeof fa> = { fa, en }

const postRoute = getRouteApi('/blog/$slug')

function PostHeader({ post, author }: { post: Post; author?: Member }) {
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
    <header className="blog-post__header" data-author={post.author}>
      {post.category && (
        <p className="blog-post__category">
          <bdi>{post.category}</bdi>
        </p>
      )}
      <h1>{post.title}</h1>
      <div className="blog-post__byline">
        {author?.photo && (
          <img src={author.photo} alt="" width="44" height="44" />
        )}
        <span>
          {labels.author}{' '}
          <Link to="/team/$slug" params={{ slug: post.author }}>
            <bdi>{author?.name || post.author}</bdi>
          </Link>
        </span>
        <span>
          <time dateTime={post.date}>
            {postDate ? dateFormat.format(postDate) : post.date}
          </time>
          <span aria-hidden="true"> · </span>
          {minutes === 1
            ? labels.minutesOne(numberFormat.format(minutes))
            : labels.minutesOther(numberFormat.format(minutes))}
        </span>
      </div>
    </header>
  )
}

function RelatedPosts({
  posts,
  members,
}: {
  posts: Post[]
  members: Member[]
}) {
  const { language } = useLanguage()
  const labels = translations[language]
  const dateFormat = new Intl.DateTimeFormat(locales[language], {
    calendar: 'gregory',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })

  function formatPostDate(date: string) {
    const parsed = parseProjectDate(date)
    return parsed ? dateFormat.format(parsed) : date
  }

  return (
    <nav className="blog-related" aria-labelledby="other-posts-heading">
      <h2 id="other-posts-heading">{labels.otherPosts}</h2>
      <ul>
        {posts.map((post) => (
          <li key={post.slug} data-author={post.author}>
            <Link to="/blog/$slug" params={{ slug: post.slug }}>
              {post.category && (
                <span className="blog-related__category">
                  <bdi>{post.category}</bdi>
                </span>
              )}
              <strong>{post.title}</strong>
              <span className="blog-related__meta">
                <bdi>
                  {getMemberBySlug(members, post.author)?.name || post.author}
                </bdi>
                <span aria-hidden="true"> · </span>
                <time dateTime={post.date}>{formatPostDate(post.date)}</time>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default function PostPage() {
  const { language } = useLanguage()
  const labels = translations[language]
  const arrow = arrows[language]
  const membersState = useMembers()
  const members = membersState.status === 'success' ? membersState.members : []
  const { slug } = postRoute.useParams()
  const state = usePosts()

  if (state.status !== 'success') {
    return (
      <main className="site-container blog-post">
        {state.status === 'loading' ? (
          <p role="status">{labels.loading}</p>
        ) : (
          <p role="alert">{labels.error}</p>
        )}
      </main>
    )
  }

  const post = getPostBySlug(state.posts, slug)

  if (!post) return <NotFoundPage />

  const author = getMemberBySlug(members, post.author)
  const otherPosts = getOtherPosts(state.posts, post.slug)

  return (
    <main className="site-container blog-post">
      <nav className="blog-post__breadcrumb" aria-label={labels.breadcrumb}>
        <ol>
          <li>
            <Link to="/blog">{labels.blog}</Link>
          </li>
          <li aria-hidden="true">{arrow.separator}</li>
          <li aria-current="page">{post.title}</li>
        </ol>
      </nav>
      <article className="blog-post__article">
        <PostHeader post={post} author={author} />
        <div className="blog-post__body">
          {post.body.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </article>
      {otherPosts.length > 0 && (
        <RelatedPosts posts={otherPosts} members={members} />
      )}
    </main>
  )
}
