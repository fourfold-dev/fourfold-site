import assert from 'node:assert/strict'

const baseUrl = process.argv[2] ?? 'http://127.0.0.1:8080'

function request(path) {
  return fetch(new URL(path, baseUrl), { signal: AbortSignal.timeout(10_000) })
}

const home = await request('/')
const html = await home.text()
assert.equal(home.status, 200, 'The homepage should return HTTP 200')
assert.match(home.headers.get('content-type') ?? '', /text\/html/)
assert.match(home.headers.get('cache-control') ?? '', /\bno-cache\b/)
assert.match(html, /id="root"/, 'The homepage should serve the app entry point')

const blog = await request('/blog')
assert.equal(
  blog.status,
  200,
  'Direct navigation to /blog should return HTTP 200',
)
assert.match(blog.headers.get('cache-control') ?? '', /\bno-cache\b/)
assert.equal(
  await blog.text(),
  html,
  '/blog should serve the same SPA entry point',
)

const assets = [...html.matchAll(/["'](\/assets\/[^"']+\.(?:js|css))["']/g)]
assert.ok(assets.length > 0, 'The entry point must reference built JS or CSS')
for (const [, path] of assets) {
  const response = await request(path)
  assert.equal(response.status, 200, path)
  assert.match(
    response.headers.get('cache-control') ?? '',
    /\bimmutable\b/,
    path,
  )
  await response.body?.cancel()
}

console.log('Homepage, direct blog navigation, and asset caching passed.')

for (const path of ['/api/members.json', '/api/projects.json']) {
  const response = await request(path)
  assert.equal(response.status, 200, path)
  assert.match(
    response.headers.get('content-type') ?? '',
    /application\/json/,
    path,
  )
  const records = await response.json()
  assert.ok(Array.isArray(records) && records.length > 0, path)
}

console.log('Member and project JSON passed.')
