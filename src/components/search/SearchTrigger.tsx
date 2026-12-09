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
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        <use href="/search.svg#search" />
      </svg>
      <kbd dir="ltr">Ctrl K</kbd>
    </Button>
  )
}
