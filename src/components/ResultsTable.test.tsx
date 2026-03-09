import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ResultsTable } from './ResultsTable'

const mockResult = {
  dimensions: { width: 10, height: 10, length: 10, mass: 10 },
  category: 'STANDARD' as const,
}

describe('ResultsTable', () => {
  it('returns null when results are empty', () => {
    const { container } = render(
      <ResultsTable results={[]} displayUnit="metric" onClear={vi.fn()} />
    )
    expect(container.firstChild).toBeNull()
  })

  it('renders table with one result in metric', () => {
    render(
      <ResultsTable
        results={[mockResult]}
        displayUnit="metric"
        onClear={vi.fn()}
      />
    )
    expect(
      screen.getByRole('table', { name: /package sort results/i })
    ).toBeInTheDocument()
    expect(screen.getAllByText('10').length).toBeGreaterThanOrEqual(1)
    expect(screen.getByText('STANDARD')).toBeInTheDocument()
    expect(screen.getByText(/Width \(cm\)/)).toBeInTheDocument()
  })

  it('renders table with one result in imperial (converted)', () => {
    render(
      <ResultsTable
        results={[mockResult]}
        displayUnit="imperial"
        onClear={vi.fn()}
      />
    )
    expect(screen.getByText(/Width \(in\)/)).toBeInTheDocument()
    expect(screen.getByText(/Mass \(lb\)/)).toBeInTheDocument()
    // 10 cm ≈ 3.94 in (displayed in table cells)
    const cells = screen.getAllByRole('cell')
    const hasConvertedValue = cells.some((cell) => cell.textContent === '3.94')
    expect(hasConvertedValue).toBe(true)
  })

  it('shows REJECTED and SPECIAL chips', () => {
    render(
      <ResultsTable
        results={[
          {
            dimensions: { width: 200, height: 200, length: 200, mass: 25 },
            category: 'REJECTED',
          },
          {
            dimensions: { width: 100, height: 100, length: 100, mass: 10 },
            category: 'SPECIAL',
          },
        ]}
        displayUnit="metric"
        onClear={vi.fn()}
      />
    )
    expect(screen.getByText('REJECTED')).toBeInTheDocument()
    expect(screen.getByText('SPECIAL')).toBeInTheDocument()
  })

  it('calls onClear when Clear table is clicked', () => {
    const onClear = vi.fn()
    render(
      <ResultsTable
        results={[mockResult]}
        displayUnit="metric"
        onClear={onClear}
      />
    )
    fireEvent.click(screen.getByRole('button', { name: /clear all results/i }))
    expect(onClear).toHaveBeenCalled()
  })

  it('resets page when results are cleared then repopulated', () => {
    const { rerender } = render(
      <ResultsTable
        results={Array.from({ length: 25 }, (_, i) => ({
          dimensions: { width: 10 + i, height: 10, length: 10, mass: 10 },
          category: 'STANDARD' as const,
        }))}
        displayUnit="metric"
        onClear={vi.fn()}
      />
    )
    expect(screen.getByLabelText(/table pagination/i)).toBeInTheDocument()
    rerender(
      <ResultsTable results={[]} displayUnit="metric" onClear={vi.fn()} />
    )
    expect(screen.queryByRole('table')).not.toBeInTheDocument()
    rerender(
      <ResultsTable
        results={[mockResult]}
        displayUnit="metric"
        onClear={vi.fn()}
      />
    )
    expect(screen.getByRole('table')).toBeInTheDocument()
    expect(screen.getByText('STANDARD')).toBeInTheDocument()
  })

  it('shows pagination when more than 20 rows', () => {
    const manyResults = Array.from({ length: 21 }, (_, i) => ({
      dimensions: { width: 10 + i, height: 10, length: 10, mass: 10 },
      category: 'STANDARD' as const,
    }))
    render(
      <ResultsTable
        results={manyResults}
        displayUnit="metric"
        onClear={vi.fn()}
      />
    )
    expect(screen.getByLabelText(/table pagination/i)).toBeInTheDocument()
  })

  it('displays large numbers with comma separators', () => {
    render(
      <ResultsTable
        results={[
          {
            dimensions: { width: 1000, height: 2500, length: 100, mass: 1500 },
            category: 'SPECIAL' as const,
          },
        ]}
        displayUnit="metric"
        onClear={vi.fn()}
      />
    )
    expect(screen.getByText('1,000')).toBeInTheDocument()
    expect(screen.getByText('2,500')).toBeInTheDocument()
    expect(screen.getByText('1,500')).toBeInTheDocument()
  })

  it('renders table header cells with bold font', () => {
    render(
      <ResultsTable
        results={[mockResult]}
        displayUnit="metric"
        onClear={vi.fn()}
      />
    )
    const headerCells = screen.getAllByRole('columnheader')
    expect(headerCells.length).toBeGreaterThanOrEqual(1)
    headerCells.forEach((cell) => {
      const fontWeight = window.getComputedStyle(cell).fontWeight
      expect(['700', 'bold'].includes(fontWeight)).toBe(true)
    })
  })

  it('filters table by category and shows only matching rows', async () => {
    const user = userEvent.setup()
    render(
      <ResultsTable
        results={[
          {
            dimensions: { width: 10, height: 10, length: 10, mass: 10 },
            category: 'STANDARD',
          },
          {
            dimensions: { width: 200, height: 200, length: 200, mass: 25 },
            category: 'REJECTED',
          },
          {
            dimensions: { width: 100, height: 100, length: 100, mass: 10 },
            category: 'SPECIAL',
          },
        ]}
        displayUnit="metric"
        onClear={vi.fn()}
      />
    )
    expect(screen.getByText('STANDARD')).toBeInTheDocument()
    expect(screen.getByText('REJECTED')).toBeInTheDocument()
    expect(screen.getByText('SPECIAL')).toBeInTheDocument()

    const filterSelect = screen.getByRole('combobox', {
      name: /filter by category/i,
    })
    await user.click(filterSelect)
    await user.click(screen.getByRole('option', { name: 'REJECTED' }))

    const table = screen.getByRole('table', { name: /package sort results/i })
    expect(table).toHaveTextContent('REJECTED')
    expect(table).not.toHaveTextContent('STANDARD')
    expect(table).not.toHaveTextContent('SPECIAL')
    const bodyRows = within(table).getAllByRole('row').slice(1)
    expect(bodyRows).toHaveLength(1)
  })

  it('updates pagination count when filter is applied', async () => {
    const user = userEvent.setup()
    const manyResults = [
      ...Array.from({ length: 25 }, () => ({
        dimensions: { width: 10, height: 10, length: 10, mass: 10 },
        category: 'STANDARD' as const,
      })),
      ...Array.from({ length: 22 }, () => ({
        dimensions: { width: 200, height: 200, length: 200, mass: 25 },
        category: 'REJECTED' as const,
      })),
    ]
    render(
      <ResultsTable
        results={manyResults}
        displayUnit="metric"
        onClear={vi.fn()}
      />
    )
    expect(screen.getByLabelText(/table pagination/i)).toBeInTheDocument()
    expect(screen.getByText(/of 47/)).toBeInTheDocument()

    const filterSelect = screen.getByRole('combobox', {
      name: /filter by category/i,
    })
    await user.click(filterSelect)
    await user.click(screen.getByRole('option', { name: 'REJECTED' }))

    expect(screen.getByText(/of 22/)).toBeInTheDocument()
  })

  it('resets to first page when filter changes', async () => {
    const user = userEvent.setup()
    const results = Array.from({ length: 25 }, (_, i) => ({
      dimensions: { width: 10 + i, height: 10, length: 10, mass: 10 },
      category: (i < 15 ? 'STANDARD' : 'SPECIAL') as const,
    }))
    render(
      <ResultsTable results={results} displayUnit="metric" onClear={vi.fn()} />
    )
    fireEvent.click(screen.getByRole('button', { name: /next page/i }))
    expect(screen.getByText(/of 25/)).toBeInTheDocument()

    const filterSelect = screen.getByRole('combobox', {
      name: /filter by category/i,
    })
    await user.click(filterSelect)
    await user.click(screen.getByRole('option', { name: 'SPECIAL' }))

    const table = screen.getByRole('table', { name: /package sort results/i })
    const bodyRows = within(table).getAllByRole('row').slice(1)
    expect(bodyRows).toHaveLength(10)
    expect(table).toHaveTextContent('SPECIAL')
  })
})
