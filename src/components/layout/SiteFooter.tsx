import { Link } from '@tanstack/react-router'
import { navigation } from '../../data/navigation.ts'

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <Link to="/" className="site-footer__brand">
        fourfold
      </Link>

      <nav className="site-footer__nav" aria-label="پیوندهای فوتر">
        {navigation.map(({ to, label }) => (
          <Link key={to} to={to}>
            {label}
          </Link>
        ))}
      </nav>

      <div className="site-footer__social">
        <a href="https://github.com/fourfold-dev">گیت‌هاب</a>
        <Link to="/team">لینکدین اعضا</Link>
      </div>
    </footer>
  )
}
