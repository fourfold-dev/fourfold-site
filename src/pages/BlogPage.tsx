import { posts } from '../data/posts'
import { Link } from '@tanstack/react-router'

export default function BlogPage() {
  return (
    <section>
      <h1>Blog</h1>
      {posts.map((post) => (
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
