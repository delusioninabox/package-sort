/**
 * CLI to call the sort function from the terminal.
 * Usage: npm run sort -- <width> <height> <length> <mass>
 * All values are in metric: dimensions in cm, mass in kg.
 */
import { sort } from '../src/lib/sort'

const args = process.argv.slice(2)
if (args.length !== 4) {
  console.error(
    'Usage: npm run sort -- <width> <height> <length> <mass>\n' +
      '  All in metric: width, height, length in cm; mass in kg.\n' +
      'Example: npm run sort -- 10 10 10 10'
  )
  process.exit(1)
}

const [width, height, length, mass] = args.map((s) => parseFloat(s))

try {
  const category = sort({ width, height, length, mass })
  console.log(category)
} catch (err) {
  console.error(err instanceof Error ? err.message : err)
  process.exit(1)
}
