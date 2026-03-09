/**
 * Package dimensions and mass in metric units for the sort function.
 * All dimensions are in centimeters (cm), mass is in kilograms (kg).
 */
export interface SortInput {
  /** Width in cm */
  width: number
  /** Height in cm */
  height: number
  /** Length in cm */
  length: number
  /** Mass in kg */
  mass: number
}

/**
 * Category returned by the package sort function.
 * - STANDARD: neither bulky nor heavy
 * - SPECIAL: bulky or heavy (but not both)
 * - REJECTED: both bulky and heavy
 */
export type SortCategory = 'STANDARD' | 'SPECIAL' | 'REJECTED'

/**
 * Validates that a value is a finite number greater than zero.
 * Floats are allowed; negative and zero are invalid.
 */
function isValidDimension(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value > 0
}

/**
 * Categorizes a package based on volume and mass rules.
 *
 * Volume = width × height × length (cm³).
 * - isBulky: volume >= 1,000,000 cm³ OR any dimension >= 150 cm
 * - isHeavy: mass >= 20 kg
 *
 * Returns:
 * - STANDARD when neither bulky nor heavy
 * - SPECIAL when bulky or heavy (but not both)
 * - REJECTED when both bulky and heavy
 *
 * @param input - Package dimensions (cm) and mass (kg)
 * @returns The sort category
 * @throws Error if any value is missing, not a number, NaN, negative, or zero
 */
export function sort(input: SortInput): SortCategory {
  const { width, height, length, mass } = input

  if (!isValidDimension(width)) {
    throw new Error('Invalid width: must be a positive number')
  }
  if (!isValidDimension(height)) {
    throw new Error('Invalid height: must be a positive number')
  }
  if (!isValidDimension(length)) {
    throw new Error('Invalid length: must be a positive number')
  }
  if (!isValidDimension(mass)) {
    throw new Error('Invalid mass: must be a positive number')
  }

  const volume = width * height * length
  const isBulky =
    volume >= 1_000_000 || width >= 150 || height >= 150 || length >= 150
  const isHeavy = mass >= 20

  if (isBulky && isHeavy) {
    return 'REJECTED'
  }
  if (isBulky || isHeavy) {
    return 'SPECIAL'
  }
  return 'STANDARD'
}
