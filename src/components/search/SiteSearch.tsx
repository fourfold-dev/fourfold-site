import { useNavigate } from '@tanstack/react-router'
import { useEffect, useState, type KeyboardEvent } from 'react'
import { findSiteSearchItems } from '../../lib/siteSearch'
import type { SiteSearchItem } from '../../lib/siteSearchIndex'
import SearchDialog from './SearchDialog'
import { useSiteSearchItems } from './useSiteSearchItems'

export default function SiteSearch({ onDismiss }: { onDismiss: () => void }) {
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<SiteSearchItem>()
  const { items, loading, failed } = useSiteSearchItems()
  const navigate = useNavigate()
  const results = findSiteSearchItems(items, query)

  const active = selected && results.includes(selected) ? selected : results[0]
  const activeIndex = active ? results.indexOf(active) : -1
  const activeId =
    activeIndex < 0 ? undefined : 'site-search-result-' + activeIndex

  useEffect(() => {
    if (activeId)
      document.getElementById(activeId)?.scrollIntoView({ block: 'nearest' })
  }, [activeId, active])

  function navigateResults(event: KeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing || !active) return

    if (event.key === 'Enter') {
      event.preventDefault()
      openResult(active)
      return
    }

    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
    event.preventDefault()
    const offset = event.key === 'ArrowDown' ? 1 : -1
    setSelected(
      results[(activeIndex + offset + results.length) % results.length],
    )
  }

  function openResult(item: SiteSearchItem) {
    onDismiss()
    void navigate(item.destination)
  }

  return (
    <SearchDialog onDismiss={onDismiss}>
      <input
        className="search-dialog__input"
        type="text"
        inputMode="search"
        autoComplete="off"
        role="combobox"
        aria-autocomplete="list"
        aria-controls="site-search-results"
        aria-expanded={results.length > 0}
        aria-activedescendant={activeId}
        placeholder="صفحه، عضو، پروژه یا نوشته…"
        aria-label="عبارت جست‌وجو"
        value={query}
        onChange={(event) => {
          setQuery(event.target.value)
          setSelected(undefined)
        }}
        onKeyDown={navigateResults}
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
      <ul
        id="site-search-results"
        className="search-dialog__results"
        role="listbox"
        aria-label="نتایج جست‌وجو"
        hidden={results.length === 0}
      >
        {results.map((item, index) => (
          <li
            key={item.category + ':' + item.title + ':' + index}
            id={'site-search-result-' + index}
            role="option"
            aria-selected={item === active}
            className="search-dialog__result"
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => openResult(item)}
          >
            <span>{item.title}</span>
            <span className="search-dialog__category">{item.category}</span>
          </li>
        ))}
      </ul>
    </SearchDialog>
  )
}
