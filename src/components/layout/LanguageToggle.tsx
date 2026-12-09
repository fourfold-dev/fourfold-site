import { useLanguage, type Language } from '../../i18n/language.ts'
import Button from '../ui/Button.tsx'

const languageNames: Record<Language, string> = {
  fa: 'فا',
  en: 'EN',
}

const fa = {
  switchLanguage: (name: string) => `${name}، تغییر زبان به انگلیسی`,
}

const en: typeof fa = {
  switchLanguage: (name: string) => `${name}, Switch to Persian`,
}

const translations: Record<Language, typeof fa> = { fa, en }

export default function LanguageToggle() {
  const { language, setLanguage } = useLanguage()
  const labels = translations[language]
  const nextLanguage = language === 'fa' ? 'en' : 'fa'

  return (
    <Button
      className="site-header__language"
      aria-label={labels.switchLanguage(languageNames[nextLanguage])}
      onClick={() => setLanguage(nextLanguage)}
    >
      <span lang={nextLanguage}>{languageNames[nextLanguage]}</span>
    </Button>
  )
}
