import { describe, it, expect } from 'vitest'
import { sort } from './sort'

describe('sort', () => {
  describe('STANDARD category', () => {
    it('returns STANDARD when volume and dimensions are below thresholds and mass is below 20kg', () => {
      expect(sort({ width: 10, height: 10, length: 10, mass: 10 })).toBe(
        'STANDARD'
      )
    })

    it('returns STANDARD for small positive floats', () => {
      expect(sort({ width: 0.1, height: 0.1, length: 0.1, mass: 0.01 })).toBe(
        'STANDARD'
      )
    })

    it('returns STANDARD when volume is just under 1,000,000 and all dimensions under 150', () => {
      // 99*99*102 = 999702
      expect(sort({ width: 99, height: 99, length: 102, mass: 19 })).toBe(
        'STANDARD'
      )
    })

    it('returns STANDARD when mass is just under 20kg', () => {
      expect(sort({ width: 50, height: 50, length: 50, mass: 19.99 })).toBe(
        'STANDARD'
      )
    })
  })

  describe('SPECIAL category', () => {
    it('returns SPECIAL when volume >= 1,000,000 but mass < 20', () => {
      // 100*100*100 = 1,000,000
      expect(sort({ width: 100, height: 100, length: 100, mass: 10 })).toBe(
        'SPECIAL'
      )
    })

    it('returns SPECIAL when one dimension >= 150 but mass < 20', () => {
      expect(sort({ width: 150, height: 10, length: 10, mass: 10 })).toBe(
        'SPECIAL'
      )
    })

    it('returns SPECIAL when mass >= 20 but not bulky', () => {
      expect(sort({ width: 50, height: 50, length: 50, mass: 20 })).toBe(
        'SPECIAL'
      )
    })

    it('returns SPECIAL at boundary: volume exactly 1,000,000', () => {
      expect(sort({ width: 100, height: 100, length: 100, mass: 19 })).toBe(
        'SPECIAL'
      )
    })

    it('returns SPECIAL at boundary: dimension exactly 150', () => {
      expect(sort({ width: 150, height: 1, length: 1, mass: 1 })).toBe(
        'SPECIAL'
      )
    })

    it('returns SPECIAL at boundary: mass exactly 20', () => {
      expect(sort({ width: 10, height: 10, length: 10, mass: 20 })).toBe(
        'SPECIAL'
      )
    })
  })

  describe('REJECTED category', () => {
    it('returns REJECTED when both bulky and heavy', () => {
      expect(sort({ width: 100, height: 100, length: 100, mass: 20 })).toBe(
        'REJECTED'
      )
    })

    it('returns REJECTED when dimension >= 150 and mass >= 20', () => {
      expect(sort({ width: 150, height: 10, length: 10, mass: 20 })).toBe(
        'REJECTED'
      )
    })

    it('returns REJECTED at boundaries', () => {
      expect(sort({ width: 150, height: 100, length: 100, mass: 20 })).toBe(
        'REJECTED'
      )
    })
  })

  describe('invalid inputs', () => {
    it('throws on negative width', () => {
      expect(() =>
        sort({ width: -1, height: 10, length: 10, mass: 10 })
      ).toThrow('Invalid width: must be a positive number')
    })

    it('throws on zero width', () => {
      expect(() =>
        sort({ width: 0, height: 10, length: 10, mass: 10 })
      ).toThrow('Invalid width: must be a positive number')
    })

    it('throws on negative mass', () => {
      expect(() =>
        sort({ width: 10, height: 10, length: 10, mass: -5 })
      ).toThrow('Invalid mass: must be a positive number')
    })

    it('throws on zero mass', () => {
      expect(() =>
        sort({ width: 10, height: 10, length: 10, mass: 0 })
      ).toThrow('Invalid mass: must be a positive number')
    })

    it('throws on NaN width', () => {
      expect(() =>
        sort({ width: NaN, height: 10, length: 10, mass: 10 })
      ).toThrow('Invalid width: must be a positive number')
    })

    it('throws on non-number width', () => {
      expect(() =>
        sort({
          width: '10' as unknown as number,
          height: 10,
          length: 10,
          mass: 10,
        })
      ).toThrow('Invalid width: must be a positive number')
    })

    it('throws on undefined width', () => {
      expect(() =>
        sort({
          width: undefined as unknown as number,
          height: 10,
          length: 10,
          mass: 10,
        })
      ).toThrow('Invalid width: must be a positive number')
    })

    it('throws on invalid height', () => {
      expect(() =>
        sort({ width: 10, height: 0, length: 10, mass: 10 })
      ).toThrow('Invalid height: must be a positive number')
    })

    it('throws on invalid length', () => {
      expect(() =>
        sort({ width: 10, height: 10, length: -1, mass: 10 })
      ).toThrow('Invalid length: must be a positive number')
    })
  })
})
