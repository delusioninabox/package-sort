import { useState, useCallback } from 'react'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import FormControlLabel from '@mui/material/FormControlLabel'
import Switch from '@mui/material/Switch'
import Stack from '@mui/material/Stack'
import Grid from '@mui/material/Grid'
import CircularProgress from '@mui/material/CircularProgress'
import type { DisplayUnit } from '../types'
import type { SortResult } from '../types'
import { sort } from '../lib/sort'
import { toMetric } from '../lib/units'

type FieldName = 'width' | 'height' | 'length' | 'mass'

export interface PackageFormProps {
  /** Current display unit; form and table use this */
  displayUnit: DisplayUnit
  /** Called when user toggles metric/imperial */
  onDisplayUnitChange: (unit: DisplayUnit) => void
  /** Called after successful sort; add result to table and clear form */
  onSuccess: (result: SortResult) => void
  /** Called when sort throws; show in toast */
  onError: (message: string) => void
}

const initialValues = {
  width: '',
  height: '',
  length: '',
  mass: '',
}

/**
 * Form for entering package dimensions and mass.
 * Validates no negative/zero on submit; converts imperial to metric before calling sort.
 */
export function PackageForm({
  displayUnit,
  onDisplayUnitChange,
  onSuccess,
  onError,
}: PackageFormProps) {
  const [values, setValues] = useState(initialValues)
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<FieldName, string>>
  >({})
  const [loading, setLoading] = useState(false)

  const handleChange = useCallback((field: FieldName, raw: string) => {
    const next = raw.replace(/[^0-9.]/g, '')
    setValues((prev) => ({ ...prev, [field]: next }))
    setFieldErrors((prev) => {
      const nextErrors = { ...prev }
      delete nextErrors[field]
      return nextErrors
    })
  }, [])

  const getNumericValues = useCallback(() => {
    const w = parseFloat(values.width)
    const h = parseFloat(values.height)
    const l = parseFloat(values.length)
    const m = parseFloat(values.mass)
    return { width: w, height: h, length: l, mass: m }
  }, [values])

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault()
      const num = getNumericValues()

      const errors: Partial<Record<FieldName, string>> = {}
      if (num.width <= 0 || Number.isNaN(num.width))
        errors.width = 'Must be greater than zero'
      if (num.height <= 0 || Number.isNaN(num.height))
        errors.height = 'Must be greater than zero'
      if (num.length <= 0 || Number.isNaN(num.length))
        errors.length = 'Must be greater than zero'
      if (num.mass <= 0 || Number.isNaN(num.mass))
        errors.mass = 'Must be greater than zero'

      if (Object.keys(errors).length > 0) {
        setFieldErrors(errors)
        return
      }

      setLoading(true)
      setFieldErrors({})
      try {
        const metric =
          displayUnit === 'imperial'
            ? toMetric({
                width: num.width,
                height: num.height,
                length: num.length,
                mass: num.mass,
              })
            : {
                width: num.width,
                height: num.height,
                length: num.length,
                mass: num.mass,
              }
        const category = sort(metric)
        onSuccess({ dimensions: metric, category })
        setValues(initialValues)
      } catch (err) {
        onError(err instanceof Error ? err.message : 'Something went wrong')
      } finally {
        setLoading(false)
      }
    },
    [displayUnit, getNumericValues, onSuccess, onError]
  )

  const handleClear = useCallback(() => {
    setValues(initialValues)
    setFieldErrors({})
  }, [])

  const isMetric = displayUnit === 'metric'
  const lengthUnit = isMetric ? 'cm' : 'in'
  const massUnit = isMetric ? 'kg' : 'lb'

  return (
    <Card>
      <CardContent>
        <Typography variant="h6" component="h2" gutterBottom>
          Package dimensions
        </Typography>
        <FormControlLabel
          control={
            <Switch
              checked={!isMetric}
              onChange={(_, checked) =>
                onDisplayUnitChange(checked ? 'imperial' : 'metric')
              }
              aria-label="Toggle metric (cm, kg) or imperial (in, lb)"
            />
          }
          label={isMetric ? 'Metric (cm, kg)' : 'Imperial (in, lb)'}
        />
        <form onSubmit={handleSubmit} noValidate>
          <Grid container spacing={2} sx={{ mt: 2 }}>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                label={`Width (${lengthUnit})`}
                value={values.width}
                onChange={(e) => handleChange('width', e.target.value)}
                error={Boolean(fieldErrors.width)}
                helperText={fieldErrors.width}
                inputMode="decimal"
                inputProps={{ 'aria-label': `Width in ${lengthUnit}` }}
                fullWidth
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                label={`Height (${lengthUnit})`}
                value={values.height}
                onChange={(e) => handleChange('height', e.target.value)}
                error={Boolean(fieldErrors.height)}
                helperText={fieldErrors.height}
                inputMode="decimal"
                inputProps={{ 'aria-label': `Height in ${lengthUnit}` }}
                fullWidth
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                label={`Length (${lengthUnit})`}
                value={values.length}
                onChange={(e) => handleChange('length', e.target.value)}
                error={Boolean(fieldErrors.length)}
                helperText={fieldErrors.length}
                inputMode="decimal"
                inputProps={{ 'aria-label': `Length in ${lengthUnit}` }}
                fullWidth
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                label={`Mass (${massUnit})`}
                value={values.mass}
                onChange={(e) => handleChange('mass', e.target.value)}
                error={Boolean(fieldErrors.mass)}
                helperText={fieldErrors.mass}
                inputMode="decimal"
                inputProps={{ 'aria-label': `Mass in ${massUnit}` }}
                fullWidth
              />
            </Grid>
            <Grid size={12}>
              <Stack direction="row" spacing={2}>
                <Button
                  type="submit"
                  variant="contained"
                  disabled={loading}
                  startIcon={
                    loading ? (
                      <CircularProgress size={20} color="inherit" />
                    ) : null
                  }
                  aria-busy={loading}
                >
                  {loading ? 'Processing…' : 'Submit'}
                </Button>
                <Button
                  type="button"
                  variant="outlined"
                  onClick={handleClear}
                  disabled={loading}
                >
                  Clear
                </Button>
              </Stack>
            </Grid>
          </Grid>
        </form>
      </CardContent>
    </Card>
  )
}
