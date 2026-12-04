const API_BASE = '/api'
const cache = new Map<string, Promise<unknown>>()

export async function fetchJson(fileName: string): Promise<unknown> {
  if (cache.has(fileName)) {
    return cache.get(fileName)
  }
  const request = requestJson(fileName)
  cache.set(fileName, request)
  return request
}

async function requestJson(fileName: string): Promise<unknown> {
  try {
    const address = `${API_BASE}/${fileName}`
    const response = await fetch(address)
    if (!response.ok) {
      throw new Error(`Failed to load ${fileName} (status ${response.status})`)
    }
    try {
      return await response.json()
    } catch {
      throw new Error(`${fileName} is not valid JSON`)
    }
  } catch (error) {
    cache.delete(fileName)
    throw error
  }
}
