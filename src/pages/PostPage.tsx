import { getRouteApi, Link } from '@tanstack/react-router'
import { posts } from '../data/posts'
import NotFoundPage from './NotFoundPage'

const postRoute = getRouteApi('/blog/$slug')

export default function PostPage() {
  const { slug } = postRoute.useParams()
  const post = posts.find((post) => post.slug === slug)

  if (!post) return <NotFoundPage />
  const wordCount = post.body.join(' ').match(/\S+/g)?.length ?? 0
  const readingMinutes = Math.max(1, Math.ceil(wordCount / 200))
  const otherPosts = posts.filter((item) => item.slug !== post.slug)

  return (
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
      {otherPosts.length > 0 && (
        <section>
          <h2>نوشته‌های دیگر</h2>
          <ul>
            {otherPosts.map((item) => (
              <li key={item.slug}>
                <Link to="/blog/$slug" params={{ slug: item.slug }}>
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  )
}
