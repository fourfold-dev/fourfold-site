import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { useLanguage, type Language } from '../../i18n/language'
import './SearchDialog.css'

const fa = {
  title: 'جست‌وجوی سایت',
  close: 'بستن',
}

const en: typeof fa = {
  title: 'Search the site',
  close: 'Close',
}

const translations: Record<Language, typeof fa> = { fa, en }

export default function SearchDialog({
  children,
  onDismiss,
}: {
  children: ReactNode
  onDismiss: () => void
}) {
  const { language } = useLanguage()
  const labels = translations[language]
  const dialogRef = useRef<HTMLDialogElement>(null)

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    dialog.showModal()
    dialog.querySelector('input')?.focus()
    return () => dialog.close()
  }, [])

  return (
    <dialog
      ref={dialogRef}
      className="search-dialog"
      aria-labelledby="site-search-title"
      onCancel={(event) => {
        event.preventDefault()
        onDismiss()
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') event.stopPropagation()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onDismiss()
      }}
    >
      <div className="search-dialog__panel">
        <div className="search-dialog__header">
          <h2 id="site-search-title">{labels.title}</h2>
          <button
            type="button"
            className="search-dialog__close"
            onClick={onDismiss}
          >
            {labels.close}
          </button>
        </div>
        {children}
      </div>
    </dialog>
  )
}
