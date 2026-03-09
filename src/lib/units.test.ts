import { describe, it, expect } from 'vitest'
import {
  inchesToCm,
  lbsToKg,
  cmToInches,
  kgToLbs,
  toMetric,
  toImperial,
} from './units'

describe('inchesToCm', () => {
  it('converts inches to cm correctly', () => {
    expect(inchesToCm(1)).toBeCloseTo(2.54)
    expect(inchesToCm(10)).toBeCloseTo(25.4)
  })

  it('throws on invalid input', () => {
    expect(() => inchesToCm(0)).toThrow('Invalid inches')
    expect(() => inchesToCm(-1)).toThrow('Invalid inches')
    expect(() => inchesToCm(NaN)).toThrow('Invalid inches')
    expect(() => inchesToCm(Infinity)).toThrow('Invalid inches')
  })
})

describe('lbsToKg', () => {
  it('converts pounds to kg correctly', () => {
    expect(lbsToKg(2.205)).toBeCloseTo(1, 2)
    expect(lbsToKg(22.05)).toBeCloseTo(10, 2)
  })

  it('throws on invalid input', () => {
    expect(() => lbsToKg(0)).toThrow('Invalid pounds')
    expect(() => lbsToKg(-1)).toThrow('Invalid pounds')
  })
})

describe('cmToInches', () => {
  it('converts cm to inches correctly', () => {
    expect(cmToInches(2.54)).toBeCloseTo(1)
    expect(cmToInches(25.4)).toBeCloseTo(10)
  })

  it('throws on invalid input', () => {
    expect(() => cmToInches(0)).toThrow('Invalid cm')
    expect(() => cmToInches(-1)).toThrow('Invalid cm')
  })
})

describe('kgToLbs', () => {
  it('converts kg to pounds correctly', () => {
    expect(kgToLbs(1)).toBeCloseTo(2.205, 2)
    expect(kgToLbs(10)).toBeCloseTo(22.05, 2)
  })

  it('throws on invalid input', () => {
    expect(() => kgToLbs(0)).toThrow('Invalid kg')
    expect(() => kgToLbs(-1)).toThrow('Invalid kg')
  })
})

describe('toMetric', () => {
  it('converts imperial to metric', () => {
    const result = toMetric({
      width: 10,
      height: 10,
      length: 10,
      mass: 22.05,
    })
    expect(result.width).toBeCloseTo(25.4)
    expect(result.height).toBeCloseTo(25.4)
    expect(result.length).toBeCloseTo(25.4)
    expect(result.mass).toBeCloseTo(10, 2)
  })

  it('throws when any value is invalid', () => {
    expect(() =>
      toMetric({ width: 0, height: 10, length: 10, mass: 10 })
    ).toThrow()
    expect(() =>
      toMetric({ width: 10, height: 10, length: 10, mass: -1 })
    ).toThrow()
  })
})

describe('toImperial', () => {
  it('converts metric to imperial', () => {
    const result = toImperial({
      width: 25.4,
      height: 25.4,
      length: 25.4,
      mass: 10,
    })
    expect(result.width).toBeCloseTo(10)
    expect(result.height).toBeCloseTo(10)
    expect(result.length).toBeCloseTo(10)
    expect(result.mass).toBeCloseTo(22.05, 2)
  })

  it('throws when any value is invalid', () => {
    expect(() =>
      toImperial({ width: 0, height: 10, length: 10, mass: 10 })
    ).toThrow()
  })
})

describe('round-trip conversion', () => {
  it('toImperial(toMetric(x)) is close to x for imperial input', () => {
    const imperial = { width: 10, height: 20, length: 30, mass: 44.1 }
    const metric = toMetric(imperial)
    const back = toImperial(metric)
    expect(back.width).toBeCloseTo(imperial.width, 10)
    expect(back.height).toBeCloseTo(imperial.height, 10)
    expect(back.length).toBeCloseTo(imperial.length, 10)
    expect(back.mass).toBeCloseTo(imperial.mass, 10)
  })
})
