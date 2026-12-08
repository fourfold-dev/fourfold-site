import { useLayoutEffect, useState, type ReactNode } from 'react'
import { LanguageContext, titles, type Language } from './language.ts'

const languageStorageKey = 'language'

function readLanguage(): Language {
  try {
    if (window.localStorage.getItem(languageStorageKey) === 'en') return 'en'
  } catch {}

  return 'fa'
}

type LanguageProviderProps = {
  children: ReactNode
}

export default function LanguageProvider({ children }: LanguageProviderProps) {
  const [language, setLanguageState] = useState(readLanguage)

  useLayoutEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = language === 'fa' ? 'rtl' : 'ltr'
    document.title = titles[language]
  }, [language])

  function setLanguage(nextLanguage: Language) {
    setLanguageState(nextLanguage)
    try {
      window.localStorage.setItem(languageStorageKey, nextLanguage)
    } catch {}
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  )
}
