import { Link } from '@tanstack/react-router'
import { navigation, navigationLabels } from '../../data/navigation.ts'
import { useLanguage, type Language } from '../../i18n/language.ts'

const fa = {
  social: 'شبکه‌های اجتماعی',
  github: 'گیت‌هاب',
  linkedin: 'لینکدین در پروفایل اعضا',
  sitePages: 'صفحه‌های سایت',
  home: 'فورفولد، صفحهٔ خانه',
}

const en: typeof fa = {
  social: 'Social',
  github: 'GitHub',
  linkedin: 'LinkedIn per member',
  sitePages: 'Site pages',
  home: 'Fourfold, home page',
}

const translations: Record<Language, typeof fa> = { fa, en }

export default function SiteFooter() {
  const { language } = useLanguage()
  const labels = translations[language]

  return (
    <footer className="site-footer">
      <div className="site-container site-footer__inner">
        <div className="site-footer__social">
          <p className="site-footer__label">{labels.social}</p>
          <a href="https://github.com/fourfold-dev">{labels.github}</a>
          <Link to="/team" className="site-footer__linkedin">
            {labels.linkedin}
          </Link>
        </div>

        <nav className="site-footer__nav" aria-labelledby="footer-navigation">
          <p className="site-footer__label" id="footer-navigation">
            {labels.sitePages}
          </p>
          {navigation.map(({ key, to }) => (
            <Link key={to} to={to}>
              {navigationLabels[language][key]}
            </Link>
          ))}
        </nav>

        <div className="site-footer__branding">
          <Link to="/" className="site-footer__brand" aria-label={labels.home}>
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
