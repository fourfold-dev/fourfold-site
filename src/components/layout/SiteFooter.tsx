import { Link } from '@tanstack/react-router'
import { navigation } from '../../data/navigation.ts'

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-container site-footer__inner">
        <div className="site-footer__social">
          <p className="site-footer__label">شبکه‌های اجتماعی</p>
          <a href="https://github.com/fourfold-dev">گیت‌هاب</a>
          <Link to="/team">لینکدین در پروفایل اعضا</Link>
        </div>

        <nav className="site-footer__nav" aria-labelledby="footer-navigation">
          <p className="site-footer__label" id="footer-navigation">
            صفحه‌های سایت
          </p>
          {navigation.map(({ to, label }) => (
            <Link key={to} to={to}>
              {label}
            </Link>
          ))}
        </nav>

        <div className="site-footer__branding">
          <Link
            to="/"
            className="site-footer__brand"
            aria-label="فورفولد، صفحهٔ خانه"
          >
            <img
              src={`${import.meta.env.BASE_URL}favicon.svg`}
              alt=""
              width={72}
              height={72}
            />
          </Link>
          <p className="site-footer__wordmark" dir="ltr" aria-hidden="true">
            <span className="site-footer__wordmark-text">
              <span>fo</span>
              <span>ur</span>
              <span>fo</span>
              <span>ld</span>
              <span className="site-footer__slash">/</span>
            </span>
          </p>
        </div>
      </div>
    </footer>
  )
}
