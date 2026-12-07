import { Link } from '@tanstack/react-router'
import { getSortedPosts } from '../../lib/posts'
import Card from '../ui/Card'

export default function MemberPosts({ slug }: { slug: string }) {
  const posts = getSortedPosts().filter((post) => post.author === slug)

  return (
    <section className="member-resume__section" aria-labelledby="resume-posts">
      <h2 id="resume-posts">نوشته‌ها</h2>
      {posts.length === 0 ? (
        <p>هنوز نوشته‌ای از این عضو منتشر نشده است.</p>
      ) : (
        <ul className="member-resume__work-list">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link
                className="member-resume__work-link"
                to="/blog/$slug"
                params={{ slug: post.slug }}
                aria-labelledby={`resume-post-${post.slug}`}
              >
                <Card>
                  <h3 id={`resume-post-${post.slug}`}>
                    <bdi>{post.title}</bdi>
                  </h3>
                  <p dir="auto">{post.description}</p>
                  <time dateTime={post.date} dir="ltr">
                    {post.date}
                  </time>
                </Card>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
