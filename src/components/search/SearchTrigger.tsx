import { useLanguage, type Language } from '../../i18n/language'
import Button from '../ui/Button'
import './SearchTrigger.css'

const fa = {
  search: 'جست‌وجوی سایت',
}

const en: typeof fa = {
  search: 'Search the site',
}

const translations: Record<Language, typeof fa> = { fa, en }

export default function SearchTrigger({ onClick }: { onClick: () => void }) {
  const { language } = useLanguage()
  const labels = translations[language]

  return (
    <Button
      className="search-trigger"
      aria-label={labels.search}
      aria-haspopup="dialog"
      aria-keyshortcuts="Control+K Meta+K"
      onClick={onClick}
    >
      <svg
        viewBox="0 0 24 24"
        width="20"
        height="20"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        <circle cx="10.5" cy="10.5" r="6.5" />
        <path d="m16 16 4 4" strokeLinecap="round" />
      </svg>
      <kbd dir="ltr">Ctrl K</kbd>
    </Button>
  )
}
