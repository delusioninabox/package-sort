/**
 * Metric package dimensions and mass (cm, kg).
 */
export interface MetricInput {
  width: number
  height: number
  length: number
  mass: number
}

/**
 * Imperial package dimensions and mass (inches, pounds).
 */
export interface ImperialInput {
  width: number
  height: number
  length: number
  mass: number
}

const CM_PER_INCH = 2.54
const LB_PER_KG = 2.205

/**
 * Converts inches to centimeters.
 * @param inches - Length in inches
 * @returns Length in cm
 * @throws Error if value is not a finite positive number
 */
export function inchesToCm(inches: number): number {
  if (typeof inches !== 'number' || !Number.isFinite(inches) || inches <= 0) {
    throw new Error('Invalid inches: must be a positive finite number')
  }
  return inches * CM_PER_INCH
}

/**
 * Converts pounds to kilograms.
 * @param lbs - Mass in pounds
 * @returns Mass in kg
 * @throws Error if value is not a finite positive number
 */
export function lbsToKg(lbs: number): number {
  if (typeof lbs !== 'number' || !Number.isFinite(lbs) || lbs <= 0) {
    throw new Error('Invalid pounds: must be a positive finite number')
  }
  return lbs / LB_PER_KG
}

/**
 * Converts centimeters to inches.
 * @param cm - Length in cm
 * @returns Length in inches
 * @throws Error if value is not a finite positive number
 */
export function cmToInches(cm: number): number {
  if (typeof cm !== 'number' || !Number.isFinite(cm) || cm <= 0) {
    throw new Error('Invalid cm: must be a positive finite number')
  }
  return cm / CM_PER_INCH
}

/**
 * Converts kilograms to pounds.
 * @param kg - Mass in kg
 * @returns Mass in pounds
 * @throws Error if value is not a finite positive number
 */
export function kgToLbs(kg: number): number {
  if (typeof kg !== 'number' || !Number.isFinite(kg) || kg <= 0) {
    throw new Error('Invalid kg: must be a positive finite number')
  }
  return kg * LB_PER_KG
}

/**
 * Converts imperial dimensions and mass to metric.
 * @param input - Width, height, length in inches; mass in pounds
 * @returns Same dimensions in cm and kg
 * @throws Error if any value is invalid
 */
export function toMetric(input: ImperialInput): MetricInput {
  return {
    width: inchesToCm(input.width),
    height: inchesToCm(input.height),
    length: inchesToCm(input.length),
    mass: lbsToKg(input.mass),
  }
}

/**
 * Converts metric dimensions and mass to imperial for display.
 * @param input - Width, height, length in cm; mass in kg
 * @returns Same dimensions in inches and pounds
 * @throws Error if any value is invalid
 */
export function toImperial(input: MetricInput): ImperialInput {
  return {
    width: cmToInches(input.width),
    height: cmToInches(input.height),
    length: cmToInches(input.length),
    mass: kgToLbs(input.mass),
  }
}
