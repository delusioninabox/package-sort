import type { SortCategory } from './lib/sort'
import type { MetricInput } from './lib/units'

/**
 * Display unit preference for form and results table.
 */
export type DisplayUnit = 'metric' | 'imperial'

/**
 * A single package sort result stored in metric (cm, kg).
 * Used for in-memory table; category comes from sort().
 */
export interface SortResult {
  /** Dimensions and mass in metric (cm, kg) */
  dimensions: MetricInput
  /** Category from sort() */
  category: SortCategory
}
