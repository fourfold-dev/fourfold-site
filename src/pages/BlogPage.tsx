import { Link } from '@tanstack/react-router'
import Card from '../components/ui/Card'
import { getMemberBySlug } from '../lib/members'
import { getSortedPosts } from '../lib/posts'
import { useMembers } from '../lib/useMembers'

import './Blog.css'

export default function BlogPage() {
  const members = useMembers()
  const sortedPosts = getSortedPosts()

  return (
    <section className="blog-page" lang="fa" dir="rtl">
      <h1>وبلاگ تیم</h1>
      <div className="blog-list">
        {sortedPosts.map((post) => (
          <article key={post.slug}>
            <Card>
              <h2>
                <Link to="/blog/$slug" params={{ slug: post.slug }}>
                  <bdi>{post.title}</bdi>
                </Link>
              </h2>
              <p className="blog-description" dir="auto">
                {post.description}
              </p>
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
              </p>
            </Card>
          </article>
        ))}
      </div>
    </section>
  )
}
