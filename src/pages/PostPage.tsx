import { getRouteApi } from '@tanstack/react-router'
import { posts } from '../data/posts'
import NotFoundPage from './NotFoundPage'

const postRoute = getRouteApi('/blog/$slug')

export default function PostPage() {
  const { slug } = postRoute.useParams()
  const post = posts.find((post) => post.slug === slug)

  if (!post) return <NotFoundPage />

  return (
    <article>
      <h1>{post.title}</h1>
      {post.body.map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}
    </article>
  )
}
