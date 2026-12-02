import { Link } from '@tanstack/react-router'
import { posts } from '../data/posts'

export default function BlogPage() {
  const sortedPosts = [...posts].sort((a, b) => b.date.localeCompare(a.date))

  return (
    <section>
      <h1>Blog</h1>
      {sortedPosts.map((post) => (
        <article key={post.slug}>
          <h2>
            <Link to="/blog/$slug" params={{ slug: post.slug }}>
              {post.title}
            </Link>
          </h2>
          <p>{post.description}</p>
        </article>
      ))}
    </section>
  )
}
