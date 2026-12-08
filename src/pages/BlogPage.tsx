import { Link } from '@tanstack/react-router'
import { getMemberBySlug } from '../lib/members'
import { getReadingMinutes, getSortedPosts } from '../lib/posts'
import { useMembers } from '../lib/useMembers'
import { usePosts } from '../lib/usePosts'
import type { Member, Post } from '../types/types'

import './BlogIndex.css'

function PostTiming({ post }: { post: Post }) {
  return (
    <span>
      <time dir="ltr" dateTime={post.date}>
        {post.date}
      </time>
      {' · '}
      {getReadingMinutes(post.body)} دقیقه مطالعه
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
  const membersState = useMembers()
  const members = membersState.status === 'success' ? membersState.members : []
  const state = usePosts()
  const [latest, ...olderPosts] =
    state.status === 'success' ? getSortedPosts(state.posts) : []
  const latestAuthor = latest && getMemberBySlug(members, latest.author)

  return (
    <section
      className="site-container blog-index"
      lang="fa"
      dir="rtl"
      aria-labelledby="blog-title"
    >
      <header className="blog-index__heading">
        <p>۰۴ · وبلاگ · نوشته‌های تیم</p>
        <h1 id="blog-title">
          یادداشت‌هایی <span>از مسیر ساخت</span>
        </h1>
      </header>

      {state.status === 'loading' ? (
        <p role="status">در حال بارگذاری نوشته‌ها…</p>
      ) : state.status === 'error' ? (
        <p role="alert">بارگذاری نوشته‌ها با خطا روبه‌رو شد.</p>
      ) : latest ? (
        <article className="blog-index__featured">
          <div className="blog-index__featured-copy">
            <p className="blog-index__latest">
              تازه‌ترین نوشته{latest.category && ` · ${latest.category}`}
            </p>
            <h2>
              <Link
                className="blog-index__post-link"
                to="/blog/$slug"
                params={{ slug: latest.slug }}
              >
                <bdi>{latest.title}</bdi>
              </Link>
            </h2>
            <p className="blog-index__description" dir="auto">
              {latest.description}
            </p>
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
        <p>هنوز نوشته‌ای منتشر نشده است.</p>
      )}

      {olderPosts.length > 0 && (
        <ul className="blog-index__list" aria-label="نوشته‌های قبلی">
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
                    <bdi>{post.title}</bdi>
                  </Link>
                </h2>
                <p className="blog-index__description" dir="auto">
                  {post.description}
                </p>
                <p className="blog-index__row-author">
                  نوشتهٔ{' '}
                  <AuthorLink
                    post={post}
                    member={getMemberBySlug(members, post.author)}
                  />
                  <span className="blog-index__arrow" aria-hidden="true">
                    ←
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
