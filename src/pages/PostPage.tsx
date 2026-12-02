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
    </article>
  )
}
