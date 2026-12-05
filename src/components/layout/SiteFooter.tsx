import { Link } from '@tanstack/react-router'

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <Link to="/" className="site-footer__brand">
        fourfold
      </Link>

      <nav className="site-footer__nav" aria-label="Footer navigation">
        <Link to="/">Home</Link>
        <Link to="/team">Members</Link>
        <Link to="/projects">Projects</Link>
        <Link to="/blog">Blog</Link>
      </nav>

      <div className="site-footer__social">
        <a href="https://github.com/fourfold-dev">GitHub</a>
        <Link to="/team">LinkedIn (per member)</Link>
      </div>
    </footer>
  )
}
