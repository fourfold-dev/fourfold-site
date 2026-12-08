import { useLayoutEffect, useState } from 'react'
import { useLanguage, type Language } from '../../i18n/language.ts'
import Button from '../ui/Button.tsx'

type ThemePreference = 'system' | 'light' | 'dark'

const themeStorageKey = 'fourfold-theme'
const systemThemeQuery = '(prefers-color-scheme: dark)'

function readThemePreference(): ThemePreference {
  try {
    const savedTheme = window.localStorage.getItem(themeStorageKey)
    if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme
  } catch {
    // The theme can still follow the device when storage is unavailable.
  }

  return 'system'
}

const fa = {
  lightTheme: 'فعال کردن تم روشن',
  darkTheme: 'فعال کردن تم تیره',
}

const en: typeof fa = {
  lightTheme: 'Switch to light theme',
  darkTheme: 'Switch to dark theme',
}

const translations: Record<Language, typeof fa> = { fa, en }

export default function ThemeToggle() {
  const { language } = useLanguage()
  const labels = translations[language]
  const [themePreference, setThemePreference] = useState(readThemePreference)
  const [systemIsDark, setSystemIsDark] = useState(
    () => window.matchMedia(systemThemeQuery).matches,
  )
  const systemTheme = systemIsDark ? 'dark' : 'light'
  const activeTheme =
    themePreference === 'system' ? systemTheme : themePreference
  const nextTheme = activeTheme === 'dark' ? 'light' : 'dark'

  useLayoutEffect(() => {
    if (themePreference !== 'system') return

    const systemPreference = window.matchMedia(systemThemeQuery)
    const syncSystemTheme = () => setSystemIsDark(systemPreference.matches)

    syncSystemTheme()
    systemPreference.addEventListener('change', syncSystemTheme)
    return () => systemPreference.removeEventListener('change', syncSystemTheme)
  }, [themePreference])

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = activeTheme
  }, [activeTheme])

  function toggleTheme() {
    setThemePreference(nextTheme)
    try {
      window.localStorage.setItem(themeStorageKey, nextTheme)
    } catch {
      // Changing the current theme works even when it cannot be saved.
    }
  }

  return (
    <Button
      className="site-header__theme"
      aria-label={nextTheme === 'light' ? labels.lightTheme : labels.darkTheme}
      onClick={toggleTheme}
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {nextTheme === 'light' ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42m0-14.14-1.42 1.42m-11.3 11.3-1.42 1.42" />
          </>
        ) : (
          <path d="M20.9 13.3A9 9 0 0 1 10.7 3.1a9 9 0 1 0 10.2 10.2Z" />
        )}
      </svg>
    </Button>
  )
}
