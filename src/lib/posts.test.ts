import { describe, expect, it } from 'vitest'
import { getReadingMinutes } from './posts'

// Makes a text with the given number of words
function makeWords(count: number): string {
  return Array(count).fill('word').join(' ')
}

describe('getReadingMinutes', () => {
  it('returns 1 for a short text', () => {
    expect(getReadingMinutes([makeWords(50)])).toBe(1)
  })

  it('rounds up to the next minute', () => {
    expect(getReadingMinutes([makeWords(201)])).toBe(2)
  })

  it('counts the words of every paragraph', () => {
    expect(getReadingMinutes([makeWords(200), makeWords(200)])).toBe(2)
  })

  it('returns 1 for an empty body', () => {
    expect(getReadingMinutes([])).toBe(1)
  })
})
