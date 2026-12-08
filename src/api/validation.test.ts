import { afterEach, describe, expect, it, vi } from 'vitest'
import { isRecord, keepValidData } from './validation'

function isNumber(x: unknown): x is number {
  return typeof x === 'number'
}

describe('isRecord', () => {
  it('returns true for a plain object', () => {
    expect(isRecord({ id: 'shop' })).toBe(true)
  })

  it('returns false for null', () => {
    expect(isRecord(null)).toBe(false)
  })

  it('returns false for an array', () => {
    expect(isRecord([1, 2])).toBe(false)
  })

  it('returns false for a string', () => {
    expect(isRecord('shop')).toBe(false)
  })
})

describe('keepValidData', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('keeps only the items that pass the guard', () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {})
    expect(keepValidData([1, 'two', 3], isNumber, 'test.json')).toEqual([1, 3])
  })

  it('throws when the input is not an array', () => {
    expect(() => keepValidData({}, isNumber, 'test.json')).toThrow(
      'test.json must contain an array',
    )
  })

  it('warns with the number of removed items', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    keepValidData([1, 'two', 'three'], isNumber, 'test.json')
    expect(warn).toHaveBeenCalledWith('test.json: removed 2 invalid item(s)')
  })

  it('does not warn when every item is valid', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    keepValidData([1, 2], isNumber, 'test.json')
    expect(warn).not.toHaveBeenCalled()
  })
})
