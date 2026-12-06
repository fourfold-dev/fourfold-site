import { useNavigate } from '@tanstack/react-router'
import { useState } from 'react'
import { findSiteSearchItems } from '../../lib/siteSearch'
import type { SiteSearchItem } from '../../lib/siteSearchIndex'
import SearchDialog from './SearchDialog'
import { useSiteSearchItems } from './useSiteSearchItems'

export default function SiteSearch({ onDismiss }: { onDismiss: () => void }) {
  const [query, setQuery] = useState('')
  const { items, loading, failed } = useSiteSearchItems()
  const navigate = useNavigate()
  const results = findSiteSearchItems(items, query)

  function openResult(item: SiteSearchItem) {
    onDismiss()
    void navigate(item.destination)
  }

  return (
    <SearchDialog onDismiss={onDismiss}>
      <input
        className="search-dialog__input"
        type="search"
        placeholder="صفحه، عضو، پروژه یا نوشته…"
        aria-label="عبارت جست‌وجو"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <p className="search-dialog__status" role="status">
        {loading && query.trim()
          ? 'در حال بارگیری اعضا و پروژه‌ها…'
          : results.length === 0
            ? 'نتیجه‌ای پیدا نشد.'
            : query.trim()
              ? results.length.toLocaleString('fa-IR') + ' نتیجه'
              : 'صفحه‌های سایت'}
        {failed && ' بخشی از نتایج در دسترس نیست.'}
      </p>
      <ul className="search-dialog__results">
        {results.map((item, index) => (
          <li key={index}>
            <button
              type="button"
              className="search-dialog__result"
              onClick={() => openResult(item)}
            >
              <span>{item.title}</span>
              <span className="search-dialog__category">{item.category}</span>
            </button>
          </li>
        ))}
      </ul>
    </SearchDialog>
  )
}
