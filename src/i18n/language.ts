import { createContext, useContext } from 'react'

export type Language = 'fa' | 'en'

type LanguageContextValue = {
  language: Language
  setLanguage: (language: Language) => void
}

export const LanguageContext = createContext<LanguageContextValue | undefined>(
  undefined,
)

export const titles: Record<Language, string> = {
  fa: 'فورفولد | تیم توسعهٔ فرانت‌اند',
  en: 'Fourfold | Frontend team',
}

export function useLanguage(): LanguageContextValue {
  const value = useContext(LanguageContext)
  if (value === undefined) {
    throw new Error('useLanguage must be used inside LanguageProvider')
  }
  return value
}
