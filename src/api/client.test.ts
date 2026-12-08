import { afterEach, describe, expect, it, vi } from 'vitest'
import { fetchJson } from './client'

// fetchJson caches each file name, so every test uses its own file name.

afterEach(() => {
  vi.unstubAllGlobals()
})

// Replaces the real fetch with a fake one that returns the given responses
function fakeFetch(...responses: Response[]) {
  const fetchMock = vi.fn()
  for (const response of responses) {
    fetchMock.mockResolvedValueOnce(response)
  }
  vi.stubGlobal('fetch', fetchMock)
  return fetchMock
}

describe('fetchJson', () => {
  it('returns the parsed JSON', async () => {
    fakeFetch(new Response('{"id": "shop"}'))
    expect(await fetchJson('parsed.json')).toEqual({ id: 'shop' })
  })

  it('requests the file from /api', async () => {
    const fetchMock = fakeFetch(new Response('{}'))
    await fetchJson('address.json')
    expect(fetchMock).toHaveBeenCalledWith('/api/address.json')
  })

  it('reuses the first request for the same file', async () => {
    const fetchMock = fakeFetch(new Response('{}'))
    await fetchJson('cached.json')
    await fetchJson('cached.json')
    expect(fetchMock).toHaveBeenCalledTimes(1)
  })

  it('throws when the response is not ok', async () => {
    fakeFetch(new Response('', { status: 404 }))
    await expect(fetchJson('missing.json')).rejects.toThrow(
      'Failed to load missing.json (status 404)',
    )
  })

  it('throws when the response is not valid JSON', async () => {
    fakeFetch(new Response('<!doctype html>'))
    await expect(fetchJson('html.json')).rejects.toThrow(
      'html.json is not valid JSON',
    )
  })

  it('throws when an array is expected but the data is not one', async () => {
    fakeFetch(new Response('{}'))
    await expect(
      fetchJson('object.json', { expectArray: true }),
    ).rejects.toThrow('object.json must contain an array')
  })

  it('forgets a failed request, so the next call tries again', async () => {
    const fetchMock = fakeFetch(
      new Response('', { status: 500 }),
      new Response('[1]'),
    )
    await expect(fetchJson('retry.json')).rejects.toThrow()
    expect(await fetchJson('retry.json')).toEqual([1])
    expect(fetchMock).toHaveBeenCalledTimes(2)
  })
})
