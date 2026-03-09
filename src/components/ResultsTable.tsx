import { useState } from 'react'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import TablePagination from '@mui/material/TablePagination'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import Box from '@mui/material/Box'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import Select from '@mui/material/Select'
import MenuItem from '@mui/material/MenuItem'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import StarIcon from '@mui/icons-material/Star'
import CancelIcon from '@mui/icons-material/Cancel'
import type { DisplayUnit } from '../types'
import type { SortResult } from '../types'
import { toImperial } from '../lib/units'
import type { SortCategory } from '../lib/sort'

const ROWS_PER_PAGE = 20

export type CategoryFilter = 'all' | SortCategory

export interface ResultsTableProps {
  /** Results stored in metric; displayed in displayUnit */
  results: SortResult[]
  /** Current unit for display (metric = cm/kg, imperial = in/lb) */
  displayUnit: DisplayUnit
  /** Remove all results */
  onClear: () => void
}

function formatNumber(n: number): string {
  return Number.isInteger(n)
    ? n.toLocaleString('en-US')
    : n.toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })
}

function CategoryChip({ category }: { category: SortCategory }) {
  if (category === 'REJECTED') {
    return (
      <Chip
        icon={<CancelIcon aria-hidden />}
        label="REJECTED"
        color="error"
        size="small"
        aria-label="Category: Rejected"
      />
    )
  }
  if (category === 'SPECIAL') {
    return (
      <Chip
        icon={<StarIcon aria-hidden />}
        label="SPECIAL"
        color="primary"
        size="small"
        aria-label="Category: Special"
      />
    )
  }
  return (
    <Chip
      icon={<CheckCircleIcon aria-hidden />}
      label="STANDARD"
      color="success"
      size="small"
      aria-label="Category: Standard"
    />
  )
}

/**
 * Table of sort results. Displays dimensions in the current display unit (metric or imperial).
 * When displayUnit changes, values are converted for display.
 */
export function ResultsTable({
  results,
  displayUnit,
  onClear,
}: ResultsTableProps) {
  const [page, setPage] = useState(0)
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all')

  const lengthUnit = displayUnit === 'metric' ? 'cm' : 'in'
  const massUnit = displayUnit === 'metric' ? 'kg' : 'lb'

  const displayResults = results.map((r) => {
    const dims =
      displayUnit === 'imperial' ? toImperial(r.dimensions) : r.dimensions
    return {
      ...dims,
      category: r.category,
    }
  })

  const filteredResults =
    categoryFilter === 'all'
      ? displayResults
      : displayResults.filter((r) => r.category === categoryFilter)

  const totalRows = filteredResults.length
  const maxPage = Math.max(0, Math.ceil(totalRows / ROWS_PER_PAGE) - 1)
  const displayPage = totalRows === 0 ? 0 : Math.min(page, maxPage)
  const paginated = filteredResults.slice(
    displayPage * ROWS_PER_PAGE,
    displayPage * ROWS_PER_PAGE + ROWS_PER_PAGE
  )

  if (results.length === 0) return null

  return (
    <Card>
      <CardContent>
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          flexWrap="wrap"
          gap={1}
        >
          <Typography variant="h6" component="h2">
            Results
          </Typography>
          <Button
            variant="outlined"
            color="secondary"
            onClick={onClear}
            aria-label="Clear all results"
          >
            Clear table
          </Button>
        </Box>
        <FormControl
          size="small"
          sx={{ minWidth: 140, mt: 2 }}
          aria-label="Filter by category"
        >
          <InputLabel id="category-filter-label">Filter by category</InputLabel>
          <Select
            labelId="category-filter-label"
            value={categoryFilter}
            label="Filter by category"
            onChange={(e) => {
              setCategoryFilter(e.target.value as CategoryFilter)
              setPage(0)
            }}
          >
            <MenuItem value="all">All</MenuItem>
            <MenuItem value="STANDARD">STANDARD</MenuItem>
            <MenuItem value="SPECIAL">SPECIAL</MenuItem>
            <MenuItem value="REJECTED">REJECTED</MenuItem>
          </Select>
        </FormControl>
        <TableContainer sx={{ mt: 2 }}>
          <Table size="small" aria-label="Package sort results">
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: 700 }}>
                  Width ({lengthUnit})
                </TableCell>
                <TableCell sx={{ fontWeight: 700 }}>
                  Height ({lengthUnit})
                </TableCell>
                <TableCell sx={{ fontWeight: 700 }}>
                  Length ({lengthUnit})
                </TableCell>
                <TableCell sx={{ fontWeight: 700 }}>
                  Mass ({massUnit})
                </TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Category</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {paginated.map((row, index) => (
                <TableRow key={displayPage * ROWS_PER_PAGE + index}>
                  <TableCell>{formatNumber(row.width)}</TableCell>
                  <TableCell>{formatNumber(row.height)}</TableCell>
                  <TableCell>{formatNumber(row.length)}</TableCell>
                  <TableCell>{formatNumber(row.mass)}</TableCell>
                  <TableCell>
                    <CategoryChip category={row.category} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        {totalRows > ROWS_PER_PAGE && (
          <TablePagination
            component="div"
            count={totalRows}
            page={displayPage}
            onPageChange={(_, newPage) => setPage(newPage)}
            rowsPerPage={ROWS_PER_PAGE}
            rowsPerPageOptions={[ROWS_PER_PAGE]}
            aria-label="Table pagination"
          />
        )}
      </CardContent>
    </Card>
  )
}
