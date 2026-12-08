import { useNavigate } from '@tanstack/react-router'
import { useEffect, useState, type KeyboardEvent } from 'react'
import { locales, useLanguage, type Language } from '../../i18n/language'
import { findSiteSearchItems } from '../../lib/siteSearch'
import type { SiteSearchItem } from '../../lib/siteSearchIndex'
import { categoryLabels } from './labels'
import SearchDialog from './SearchDialog'
import { useSiteSearchItems } from './useSiteSearchItems'

const fa = {
  placeholder: 'صفحه، عضو، پروژه یا نوشته…',
  query: 'عبارت جست‌وجو',
  loading: 'در حال بارگیری اعضا و پروژه‌ها…',
  noResults: 'نتیجه‌ای پیدا نشد.',
  countOne: (count: string) => `${count} نتیجه`,
  countOther: (count: string) => `${count} نتیجه`,
  sitePages: 'صفحه‌های سایت',
  failed: ' بخشی از نتایج در دسترس نیست.',
  results: 'نتایج جست‌وجو',
}

const en: typeof fa = {
  placeholder: 'A page, member, project or post…',
  query: 'Search terms',
  loading: 'Loading members and projects…',
  noResults: 'No results found.',
  countOne: (count: string) => `${count} result`,
  countOther: (count: string) => `${count} results`,
  sitePages: 'Site pages',
  failed: ' Some results are not available.',
  results: 'Search results',
}

const translations: Record<Language, typeof fa> = { fa, en }

export default function SiteSearch({ onDismiss }: { onDismiss: () => void }) {
  const { language } = useLanguage()
  const labels = translations[language]
  const numberFormat = new Intl.NumberFormat(locales[language])
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<SiteSearchItem>()
  const { items, loading, failed } = useSiteSearchItems()
  const navigate = useNavigate()
  const results = findSiteSearchItems(items, query, categoryLabels[language])
  const resultCount = numberFormat.format(results.length)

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
        placeholder={labels.placeholder}
        aria-label={labels.query}
        value={query}
        onChange={(event) => {
          setQuery(event.target.value)
          setSelected(undefined)
        }}
        onKeyDown={navigateResults}
      />
      <p className="search-dialog__status" role="status">
        {loading && query.trim()
          ? labels.loading
          : results.length === 0
            ? labels.noResults
            : query.trim()
              ? results.length === 1
                ? labels.countOne(resultCount)
                : labels.countOther(resultCount)
              : labels.sitePages}
        {failed && labels.failed}
      </p>
      <ul
        id="site-search-results"
        className="search-dialog__results"
        role="listbox"
        aria-label={labels.results}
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
            <span className="search-dialog__category">
              {categoryLabels[language][item.category]}
            </span>
          </li>
        ))}
      </ul>
    </SearchDialog>
  )
}
