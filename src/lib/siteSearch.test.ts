import { describe, expect, it } from 'vitest'
import { findSiteSearchItems } from './siteSearch'
import type { SearchCategory, SiteSearchItem } from './siteSearchIndex'

const categoryLabels: Record<SearchCategory, string> = {
  page: 'صفحه',
  post: 'نوشته',
  member: 'عضو',
  project: 'پروژه',
}

const homePage: SiteSearchItem = {
  title: 'خانه',
  category: 'page',
  destination: { to: '/' },
}

const shayan: SiteSearchItem = {
  title: 'Shayan',
  category: 'member',
  keywords: 'frontend developer',
  destination: { to: '/team/$slug', params: { slug: 'shayan' } },
}

const onlineShop: SiteSearchItem = {
  title: 'Online Shop',
  category: 'project',
  destination: { to: '/projects/$id', params: { id: 'online-shop' } },
}

const shopApi: SiteSearchItem = {
  title: 'Shop API',
  category: 'project',
  destination: { to: '/projects/$id', params: { id: 'shop-api' } },
}

const items = [homePage, shayan, onlineShop, shopApi]

describe('findSiteSearchItems', () => {
  it('returns only pages when the query is empty', () => {
    expect(findSiteSearchItems(items, '', categoryLabels)).toEqual([homePage])
  })

  it('finds an item by its title', () => {
    expect(findSiteSearchItems(items, 'online', categoryLabels)).toEqual([
      onlineShop,
    ])
  })

  it('finds an item by its keywords', () => {
    expect(findSiteSearchItems(items, 'frontend', categoryLabels)).toEqual([
      shayan,
    ])
  })

  it('ignores case', () => {
    expect(findSiteSearchItems(items, 'ONLINE', categoryLabels)).toEqual([
      onlineShop,
    ])
  })

  it('matches Arabic ي and ك to Persian ی and ک', () => {
    const library: SiteSearchItem = { ...onlineShop, title: 'کتابخانه یادگیری' }
    expect(
      findSiteSearchItems([library], 'كتابخانه يادگيري', categoryLabels),
    ).toEqual([library])
  })

  it('treats a half-space (ZWNJ) like a normal space', () => {
    const projectsPage: SiteSearchItem = { ...homePage, title: 'پروژه‌ها' }
    expect(
      findSiteSearchItems([projectsPage], 'پروژه ها', categoryLabels),
    ).toEqual([projectsPage])
  })

  it('finds items by the label of their category', () => {
    expect(findSiteSearchItems(items, 'پروژه', categoryLabels)).toEqual([
      onlineShop,
      shopApi,
    ])
  })

  it('needs every word of the query to match', () => {
    expect(
      findSiteSearchItems(items, 'online frontend', categoryLabels),
    ).toEqual([])
  })

  it('puts titles that start with the query first', () => {
    expect(
      findSiteSearchItems([onlineShop, shopApi], 'shop', categoryLabels),
    ).toEqual([shopApi, onlineShop])
  })

  it('returns an empty list when nothing matches', () => {
    expect(findSiteSearchItems(items, 'banana', categoryLabels)).toEqual([])
  })
})
