import { useLayoutEffect, useRef, type ReactNode } from 'react'
import './SearchDialog.css'

export default function SearchDialog({
  children,
  onDismiss,
}: {
  children: ReactNode
  onDismiss: () => void
}) {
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
          <h2 id="site-search-title">جست‌وجوی سایت</h2>
          <button
            type="button"
            className="search-dialog__close"
            onClick={onDismiss}
          >
            بستن
          </button>
        </div>
        {children}
      </div>
    </dialog>
  )
}
