import { Outlet, useRouter } from '@tanstack/react-router'
import { useEffect, useState, type FocusEvent } from 'react'
import SiteSearch from '../search/SiteSearch'
import SiteCursor from './SiteCursor.tsx'
import SiteFooter from './SiteFooter.tsx'
import SiteHeader from './SiteHeader.tsx'
import './SiteLayout.css'

export default function SiteLayout() {
  const [searchOpen, setSearchOpen] = useState(false)
  const router = useRouter()

  useEffect(() => {
    if (!searchOpen) return

    return router.subscribe('onResolved', ({ hrefChanged }) => {
      if (hrefChanged) setSearchOpen(false)
    })
  }, [router, searchOpen])

  useEffect(() => {
    function openSearch(event: KeyboardEvent) {
      const isSearchKey =
        event.key.toLowerCase() === 'k' || event.code === 'KeyK'

      if (
        event.defaultPrevented ||
        event.isComposing ||
        event.altKey ||
        event.shiftKey ||
        !(event.ctrlKey || event.metaKey) ||
        !isSearchKey
      )
        return

      event.preventDefault()
      setSearchOpen(true)
    }

    document.addEventListener('keydown', openSearch)
    return () => document.removeEventListener('keydown', openSearch)
  }, [])

  function revealKeyboardFocus({
    currentTarget,
    target,
  }: FocusEvent<HTMLDivElement>) {
    const header = currentTarget.querySelector('.site-header')
    if (!header || header.contains(target) || !target.matches(':focus-visible'))
      return

    // Measure after the browser has finished scrolling for the new focus target.
    requestAnimationFrame(() => {
      if (document.activeElement !== target) return

      const focusRingClearance = 8
      const visibleTop =
        header.getBoundingClientRect().bottom + focusRingClearance
      const targetTop = target.getBoundingClientRect().top

      if (targetTop < visibleTop) {
        window.scrollBy({ top: targetTop - visibleTop, behavior: 'instant' })
      }
    })
  }

  return (
    <>
      <div className="site-layout" onFocus={revealKeyboardFocus}>
        <SiteHeader onSearch={() => setSearchOpen(true)} />
        <div className="site-layout__content">
          <Outlet />
        </div>
        <SiteFooter />
      </div>
      {searchOpen && <SiteSearch onDismiss={() => setSearchOpen(false)} />}
      <SiteCursor />
    </>
  )
}
