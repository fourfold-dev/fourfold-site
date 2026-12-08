import { getRouteApi, Link } from '@tanstack/react-router'
import { getMemberBySlug } from '../lib/members'
import { getOtherPosts, getPostBySlug, getReadingMinutes } from '../lib/posts'
import { useMembers } from '../lib/useMembers'
import { usePosts } from '../lib/usePosts'
import type { Member, Post } from '../types/types'
import NotFoundPage from './NotFoundPage'
import './Blog.css'

const postRoute = getRouteApi('/blog/$slug')

function PostHeader({ post, author }: { post: Post; author?: Member }) {
  return (
    <header className="blog-post__header" data-author={post.author}>
      {post.category && (
        <p className="blog-post__category">
          <bdi>{post.category}</bdi>
        </p>
      )}
      <h1 dir="auto">{post.title}</h1>
      <div className="blog-post__byline">
        {author?.photo && (
          <img src={author.photo} alt="" width="44" height="44" />
        )}
        <span>
          نویسنده:{' '}
          <Link to="/team/$slug" params={{ slug: post.author }}>
            <bdi>{author?.name || post.author}</bdi>
          </Link>
        </span>
        <span>
          <time dir="ltr" dateTime={post.date}>
            {post.date}
          </time>
          <span aria-hidden="true"> · </span>
          {getReadingMinutes(post.body)} دقیقه مطالعه
        </span>
      </div>
    </header>
  )
}

function RelatedPosts({
  posts,
  members,
}: {
  posts: Post[]
  members: Member[]
}) {
  return (
    <nav className="blog-related" aria-labelledby="other-posts-heading">
      <h2 id="other-posts-heading">نوشته‌های دیگر</h2>
      <ul>
        {posts.map((post) => (
          <li key={post.slug} data-author={post.author}>
            <Link to="/blog/$slug" params={{ slug: post.slug }}>
              {post.category && (
                <span className="blog-related__category">
                  <bdi>{post.category}</bdi>
                </span>
              )}
              <strong>
                <bdi>{post.title}</bdi>
              </strong>
              <span className="blog-related__meta">
                <bdi>
                  {getMemberBySlug(members, post.author)?.name || post.author}
                </bdi>
                <span aria-hidden="true"> · </span>
                <time dir="ltr" dateTime={post.date}>
                  {post.date}
                </time>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default function PostPage() {
  const membersState = useMembers()
  const members = membersState.status === 'success' ? membersState.members : []
  const { slug } = postRoute.useParams()
  const state = usePosts()

  if (state.status !== 'success') {
    return (
      <main className="site-container blog-post" lang="fa" dir="rtl">
        {state.status === 'loading' ? (
          <p role="status">در حال بارگذاری نوشته‌ها…</p>
        ) : (
          <p role="alert">بارگذاری نوشته‌ها با خطا روبه‌رو شد.</p>
        )}
      </main>
    )
  }

  const post = getPostBySlug(state.posts, slug)

  if (!post) return <NotFoundPage />

  const author = getMemberBySlug(members, post.author)
  const otherPosts = getOtherPosts(state.posts, post.slug)

  return (
    <main className="site-container blog-post" lang="fa" dir="rtl">
      <nav className="blog-post__breadcrumb" aria-label="مسیر صفحه">
        <ol>
          <li>
            <Link to="/blog">وبلاگ</Link>
          </li>
          <li aria-hidden="true">‹</li>
          <li aria-current="page">
            <bdi>{post.title}</bdi>
          </li>
        </ol>
      </nav>
      <article className="blog-post__article">
        <PostHeader post={post} author={author} />
        <div className="blog-post__body">
          {post.body.map((paragraph, index) => (
            <p key={index} dir="auto">
              {paragraph}
            </p>
          ))}
        </div>
      </article>
      {otherPosts.length > 0 && (
        <RelatedPosts posts={otherPosts} members={members} />
      )}
    </main>
  )
}
