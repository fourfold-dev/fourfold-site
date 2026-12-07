import { useLayoutEffect, useState } from 'react'

type ThemePreference = 'system' | 'light' | 'dark'

const themeStorageKey = 'fourfold-theme'

function isThemePreference(value: string | null): value is ThemePreference {
  return value === 'system' || value === 'light' || value === 'dark'
}

function readThemePreference(): ThemePreference {
  try {
    const savedTheme = window.localStorage.getItem(themeStorageKey)
    if (isThemePreference(savedTheme)) return savedTheme
  } catch {
    // The theme can still follow the device when storage is unavailable.
  }

  return 'system'
}

export default function ThemeSelect() {
  const [themePreference, setThemePreference] = useState(readThemePreference)

  useLayoutEffect(() => {
    const systemTheme = window.matchMedia('(prefers-color-scheme: dark)')

    function applyTheme() {
      const systemPreference = systemTheme.matches ? 'dark' : 'light'
      document.documentElement.dataset.theme =
        themePreference === 'system' ? systemPreference : themePreference
    }

    applyTheme()
    if (themePreference !== 'system') return

    systemTheme.addEventListener('change', applyTheme)
    return () => systemTheme.removeEventListener('change', applyTheme)
  }, [themePreference])

  return (
    <select
      aria-label="تم سایت"
      className="site-header__theme"
      value={themePreference}
      onChange={(event) => {
        const theme = event.currentTarget.value
        if (!isThemePreference(theme)) return

        setThemePreference(theme)
        try {
          window.localStorage.setItem(themeStorageKey, theme)
        } catch {
          // Changing the current theme works even when it cannot be saved.
        }
      }}
    >
      <option value="system">سیستم</option>
      <option value="light">روشن</option>
      <option value="dark">تیره</option>
    </select>
  )
}
