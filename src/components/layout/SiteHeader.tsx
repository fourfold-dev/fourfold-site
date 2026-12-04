import { Link } from '@tanstack/react-router'
import './SiteHeader.css'

export default function SiteHeader() {
  return (
    <header className="site-header">
      <Link to="/" className="site-header__brand">
        fourfold
      </Link>

      <nav aria-label="Main navigation" className="site-header__nav">
        <Link to="/">Home</Link>
        <Link to="/team">Team</Link>
        <Link to="/projects">Projects</Link>
        <Link to="/blog">Blog</Link>
      </nav>
    </header>
  )
}
