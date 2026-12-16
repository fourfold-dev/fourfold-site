import { useEffect, useRef } from 'react'
import { useLanguage } from '../../i18n/language.ts'
import './SiteCursor.css'

const labels = {
  fa: { link: 'باز کردن', button: 'انتخاب' },
  en: { link: 'Open', button: 'Select' },
}

export default function SiteCursor() {
  const { language } = useLanguage()
  const cursorRef = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const cursor = cursorRef.current
    const label = labelRef.current
    if (!cursor || !label) return

    const mouse = window.matchMedia('(hover: hover) and (pointer: fine)')
    const root = document.documentElement
    const hide = () => root.classList.remove('site-cursor-active')

    const move = (event: PointerEvent) => {
      if (
        !mouse.matches ||
        event.pointerType !== 'mouse' ||
        !(event.target instanceof Element) ||
        event.target.closest(
          'input, textarea, select, [contenteditable], dialog',
        )
      ) {
        hide()
        return
      }

      const target = event.target.closest(
        '[data-cursor-label], a[href], button:not(:disabled), summary',
      )
      const action =
        target?.getAttribute('data-cursor-label') ??
        (target
          ? target.matches('a')
            ? labels[language].link
            : labels[language].button
          : '')
      if (label.textContent !== action) label.textContent = action
      cursor.style.setProperty(
        'transform',
        `translate(${event.clientX}px, ${event.clientY}px)`,
      )
      cursor.toggleAttribute(
        'data-label-left',
        event.clientX > window.innerWidth - 180,
      )
      cursor.toggleAttribute(
        'data-label-above',
        event.clientY > window.innerHeight - 40,
      )
      root.classList.add('site-cursor-active')
    }

    function leave(event: PointerEvent) {
      if (!event.relatedTarget) hide()
    }

    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerout', leave)
    window.addEventListener('pointercancel', hide)
    window.addEventListener('blur', hide)
    mouse.addEventListener('change', hide)

    return () => {
      hide()
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerout', leave)
      window.removeEventListener('pointercancel', hide)
      window.removeEventListener('blur', hide)
      mouse.removeEventListener('change', hide)
    }
  }, [language])

  return (
    <div className="site-cursor" ref={cursorRef} aria-hidden="true">
      <span className="site-cursor__label" ref={labelRef} />
    </div>
  )
}
