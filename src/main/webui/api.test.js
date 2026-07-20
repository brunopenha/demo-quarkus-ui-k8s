import assert from 'node:assert/strict'
import test from 'node:test'

import { buildApiUrl, defaultApiBaseUrl } from './api.js'

test('uses the same-origin API gateway path by default', () => {
  assert.equal(defaultApiBaseUrl, '/api')
})

test('joins gateway base paths without duplicate slashes', () => {
  assert.equal(buildApiUrl('/api/', '/hello'), '/api/hello')
  assert.equal(buildApiUrl('/api', 'prime/17'), '/api/prime/17')
})

test('still accepts an absolute API URL for local development', () => {
  assert.equal(buildApiUrl('http://localhost:8080/', '/hello'), 'http://localhost:8080/hello')
})
