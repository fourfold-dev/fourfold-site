import { Link, useRouter } from '@tanstack/react-router'
import { useEffect, useRef, useState } from 'react'
import { navigation } from '../../data/navigation.ts'
import SearchTrigger from '../search/SearchTrigger'
import Button from '../ui/Button.tsx'
import ThemeToggle from './ThemeToggle.tsx'
import './SiteHeader.css'

const mobileMenuQuery = '(max-width: 760px)'

export default function SiteHeader({ onSearch }: { onSearch: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(
    () => window.matchMedia(mobileMenuQuery).matches,
  )
  const toggleRef = useRef<HTMLButtonElement>(null)
  const router = useRouter()

  useEffect(() => {
    const breakpoint = window.matchMedia(mobileMenuQuery)
    const updateViewport = () => {
      setIsMobile(breakpoint.matches)
      setMenuOpen(false)
    }

    breakpoint.addEventListener('change', updateViewport)
    return () => breakpoint.removeEventListener('change', updateViewport)
  }, [])

  useEffect(() => {
    if (!menuOpen) return

    function handleEscape(event: KeyboardEvent) {
      if (event.key !== 'Escape') return

      setMenuOpen(false)
      toggleRef.current?.focus()
    }

    const unsubscribe = router.subscribe('onResolved', ({ pathChanged }) => {
      if (pathChanged) setMenuOpen(false)
    })

    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('keydown', handleEscape)
      unsubscribe()
    }
  }, [menuOpen, router])

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className="site-header">
      <div className="site-container site-header__inner">
        <Link to="/" className="site-header__brand" onClick={closeMenu}>
          <svg
            className="site-header__mark"
            width="36"
            height="36"
            viewBox="0 0 120 120"
            fill="none"
            aria-hidden="true"
            focusable="false"
          >
            <g
              stroke="currentColor"
              strokeWidth="5.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M54 16H24C19.5817 16 16 19.5817 16 24V52H26" />
              <path d="M66 16H96C100.418 16 104 19.5817 104 24V52H94" />
              <path d="M54 104H24C19.5817 104 16 100.418 16 96V68H26" />
              <path d="M66 104H96C100.418 104 104 100.418 104 96V68H94" />
              <path d="M40 30L30 40L40 50" />
              <path d="M80 30L90 40L80 50" />
              <path d="M40 70L30 80L40 90" />
              <path d="M80 70L90 80L80 90" />
              <path d="M45 75L76 44L60 28L44 44L55 55" />
              <path d="M65 65L75 75" />
            </g>
          </svg>
          fourfold
        </Link>

        <Button
          ref={toggleRef}
          className="site-header__toggle"
          aria-label={menuOpen ? 'بستن منو' : 'باز کردن منو'}
          aria-expanded={menuOpen}
          aria-controls="site-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        />
        <nav
          id="site-navigation"
          aria-label="منوی اصلی"
          className="site-header__nav"
          data-open={menuOpen}
          inert={isMobile && !menuOpen}
        >
          <div className="site-header__nav-links">
            {navigation.map(({ to, label }) => (
              <Link key={to} to={to} onClick={closeMenu}>
                {label}
              </Link>
            ))}
          </div>
        </nav>
        <div className="site-header__actions">
          <ThemeToggle />
          <SearchTrigger onClick={onSearch} />
        </div>
      </div>
    </header>
  )
}
