import { getRouteApi, Link } from '@tanstack/react-router'
import { getMemberBySlug } from '../lib/members'
import { getPostBySlug, getReadingMinutes, getOtherPosts } from '../lib/posts'
import { useMembers } from '../lib/useMembers'
import NotFoundPage from './NotFoundPage'
import './Blog.css'

const postRoute = getRouteApi('/blog/$slug')

export default function PostPage() {
  const members = useMembers()
  const { slug } = postRoute.useParams()
  const post = getPostBySlug(slug)

  if (!post) return <NotFoundPage />
  const readingMinutes = getReadingMinutes(post.body)
  const otherPosts = getOtherPosts(post.slug)

  return (
    <div className="blog-page blog-post" lang="fa" dir="rtl">
      <Link to="/blog">بازگشت به وبلاگ</Link>
      <article>
        <h1 dir="auto">{post.title}</h1>
        <p className="blog-meta">
          <Link to="/team/$slug" params={{ slug: post.author }}>
            <bdi>
              {getMemberBySlug(members, post.author)?.name || post.author}
            </bdi>
          </Link>
          {' · '}
          <time dir="ltr" dateTime={post.date}>
            {post.date}
          </time>
          {' · '}
          {readingMinutes} دقیقه مطالعه
        </p>
        <div className="blog-body">
          {post.body.map((paragraph, index) => (
            <p key={index} dir="auto">
              {paragraph}
            </p>
          ))}
        </div>
      </article>
      {otherPosts.length > 0 && (
        <nav className="blog-related" aria-labelledby="other-posts-heading">
          <h2 id="other-posts-heading">نوشته‌های دیگر</h2>
          <ul>
            {otherPosts.map((item) => (
              <li key={item.slug}>
                <Link to="/blog/$slug" params={{ slug: item.slug }}>
                  <bdi>{item.title}</bdi>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  )
}
