import { Link } from '@tanstack/react-router'
import { getSortedPosts } from '../lib/posts'

export default function BlogPage() {
  const sortedPosts = getSortedPosts()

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
          <p>
            <Link to="/team/$slug" params={{ slug: post.author }}>
              {post.author}
            </Link>
            {' · '}
            <time dateTime={post.date}>{post.date}</time>
          </p>
        </article>
      ))}
    </section>
  )
}
