import { getSortedPosts } from '../../lib/posts.ts'
import { Link } from '@tanstack/react-router'

export default function LatestPosts() {
  const latestPosts = getSortedPosts().slice(0, 3)
  return (
    <section className="home-posts" aria-labelledby="home-posts-title">
      <h2 id="home-posts-title">آخرین نوشته‌ها</h2>

      <ul>
        {latestPosts.map((post) => (
          <li key={post.slug}>
            <Link to="/blog/$slug" params={{ slug: post.slug }}>
              <bdi>{post.title}</bdi>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
