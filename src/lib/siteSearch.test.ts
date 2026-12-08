import { describe, expect, it } from 'vitest'
import { findSiteSearchItems } from './siteSearch'
import type { SiteSearchItem } from './siteSearchIndex'

const homePage: SiteSearchItem = {
  title: 'خانه',
  category: 'صفحه',
  destination: { to: '/' },
}

const shayan: SiteSearchItem = {
  title: 'Shayan',
  category: 'عضو',
  keywords: 'frontend developer',
  destination: { to: '/team/$slug', params: { slug: 'shayan' } },
}

const onlineShop: SiteSearchItem = {
  title: 'Online Shop',
  category: 'پروژه',
  destination: { to: '/projects/$id', params: { id: 'online-shop' } },
}

const shopApi: SiteSearchItem = {
  title: 'Shop API',
  category: 'پروژه',
  destination: { to: '/projects/$id', params: { id: 'shop-api' } },
}

const items = [homePage, shayan, onlineShop, shopApi]

describe('findSiteSearchItems', () => {
  it('returns only pages when the query is empty', () => {
    expect(findSiteSearchItems(items, '')).toEqual([homePage])
  })

  it('finds an item by its title', () => {
    expect(findSiteSearchItems(items, 'online')).toEqual([onlineShop])
  })

  it('finds an item by its keywords', () => {
    expect(findSiteSearchItems(items, 'frontend')).toEqual([shayan])
  })

  it('ignores case', () => {
    expect(findSiteSearchItems(items, 'ONLINE')).toEqual([onlineShop])
  })

  it('matches Arabic ي and ك to Persian ی and ک', () => {
    const library: SiteSearchItem = { ...onlineShop, title: 'کتابخانه یادگیری' }
    expect(findSiteSearchItems([library], 'كتابخانه يادگيري')).toEqual([
      library,
    ])
  })

  it('treats a half-space (ZWNJ) like a normal space', () => {
    const projectsPage: SiteSearchItem = { ...homePage, title: 'پروژه‌ها' }
    expect(findSiteSearchItems([projectsPage], 'پروژه ها')).toEqual([
      projectsPage,
    ])
  })

  it('needs every word of the query to match', () => {
    expect(findSiteSearchItems(items, 'online frontend')).toEqual([])
  })

  it('puts titles that start with the query first', () => {
    expect(findSiteSearchItems([onlineShop, shopApi], 'shop')).toEqual([
      shopApi,
      onlineShop,
    ])
  })

  it('returns an empty list when nothing matches', () => {
    expect(findSiteSearchItems(items, 'banana')).toEqual([])
  })
})
