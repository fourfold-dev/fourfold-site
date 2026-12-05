const API_BASE = '/api'
const cache = new Map<string, Promise<unknown>>()

export async function fetchJson(
  fileName: string,
  { expectArray = false }: { expectArray?: boolean } = {},
): Promise<unknown> {
  const cacheKey = expectArray ? `array:${fileName}` : fileName
  const cachedRequest = cache.get(cacheKey)
  if (cachedRequest) {
    return cachedRequest
  }

  const request = requestJson(fileName, expectArray).catch((error: unknown) => {
    cache.delete(cacheKey)
    throw error
  })
  cache.set(cacheKey, request)
  return request
}

async function requestJson(
  fileName: string,
  expectArray: boolean,
): Promise<unknown> {
  const address = `${API_BASE}/${fileName}`
  const response = await fetch(address)
  if (!response.ok) {
    throw new Error(`Failed to load ${fileName} (status ${response.status})`)
  }

  let data: unknown
  try {
    data = await response.json()
  } catch {
    throw new Error(`${fileName} is not valid JSON`)
  }

  if (expectArray && !Array.isArray(data)) {
    throw new Error(`${fileName} must contain an array`)
  }
  return data
}
