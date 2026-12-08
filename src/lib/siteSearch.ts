import type { SearchCategory, SiteSearchItem } from './siteSearchIndex'

function normalize(value: string) {
  return value
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[يى]/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/\p{M}/gu, '')
    .replace(/[\u200c\u200d]/g, ' ')
    .trim()
}

export function findSiteSearchItems(
  items: SiteSearchItem[],
  query: string,
  categoryLabels: Record<SearchCategory, string>,
) {
  const phrase = normalize(query)
  if (!phrase) return items.filter(({ category }) => category === 'page')

  const words = phrase.split(/\s+/)
  const compact = (value: string) => value.replace(/\s+/g, '')
  const results: { item: SiteSearchItem; rank: number }[] = []

  for (const item of items) {
    const title = normalize(item.title)
    const keywords = normalize(
      [categoryLabels[item.category], item.keywords].join(' '),
    )
    const searchable = compact(title + ' ' + keywords)
    if (!words.every((word) => searchable.includes(word))) continue

    const compactTitle = compact(title)
    const rank = title.startsWith(phrase)
      ? 0
      : words.every((word) => compactTitle.includes(word))
        ? 1
        : 2
    results.push({ item, rank })
  }

  return results.sort((a, b) => a.rank - b.rank).map(({ item }) => item)
}
