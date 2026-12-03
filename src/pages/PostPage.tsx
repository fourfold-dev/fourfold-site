import { getRouteApi, Link } from '@tanstack/react-router'
import { getPostBySlug, getReadingMinutes, getOtherPosts } from '../lib/posts'
import NotFoundPage from './NotFoundPage'

const postRoute = getRouteApi('/blog/$slug')

export default function PostPage() {
  const { slug } = postRoute.useParams()
  const post = getPostBySlug(slug)

  if (!post) return <NotFoundPage />
  const readingMinutes = getReadingMinutes(post.body)
  const otherPosts = getOtherPosts(post.slug)

  return (
    <>
      <article>
        <h1>{post.title}</h1>
        <p>
          <Link to="/team/$slug" params={{ slug: post.author }}>
            {post.author}
          </Link>
          {' · '}
          <time dateTime={post.date}>{post.date}</time>
          {' · '}
          {readingMinutes} دقیقه مطالعه
        </p>
        {post.body.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </article>
      {otherPosts.length > 0 && (
        <nav aria-labelledby="other-posts-heading">
          <h2 id="other-posts-heading">نوشته‌های دیگر</h2>
          <ul>
            {otherPosts.map((item) => (
              <li key={item.slug}>
                <Link to="/blog/$slug" params={{ slug: item.slug }}>
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </>
  )
}
