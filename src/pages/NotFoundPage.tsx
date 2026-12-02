import { Link } from '@tanstack/react-router'

export default function NotFoundPage() {
  return (
    <main>
      <h1>404 · Page not found</h1>
      <Link to="/">Back to home</Link>
    </main>
  )
}
