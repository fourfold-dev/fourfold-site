import { Link, useRouter } from '@tanstack/react-router'
import { useEffect, useRef, useState } from 'react'
import { navigation } from '../../data/navigation.ts'
import Button from '../ui/Button.tsx'
import './SiteHeader.css'

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const router = useRouter()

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
      <Link to="/" className="site-header__brand" onClick={closeMenu}>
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
      >
        {navigation.map(({ to, label }) => (
          <Link key={to} to={to} onClick={closeMenu}>
            {label}
          </Link>
        ))}
      </nav>
    </header>
  )
}
