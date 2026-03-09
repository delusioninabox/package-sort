import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { PackageForm } from './PackageForm'

describe('PackageForm', () => {
  const defaultProps = {
    displayUnit: 'metric' as const,
    onDisplayUnitChange: vi.fn(),
    onSuccess: vi.fn(),
    onError: vi.fn(),
  }

  it('renders form with metric labels by default', () => {
    render(<PackageForm {...defaultProps} />)
    expect(screen.getByLabelText(/Width in cm/)).toBeInTheDocument()
    expect(screen.getByLabelText(/Mass in kg/)).toBeInTheDocument()
  })

  it('shows imperial labels when displayUnit is imperial', () => {
    render(<PackageForm {...defaultProps} displayUnit="imperial" />)
    expect(screen.getByLabelText(/Width in in/)).toBeInTheDocument()
    expect(screen.getByLabelText(/Mass in lb/)).toBeInTheDocument()
  })

  it('calls onDisplayUnitChange when toggle is switched', async () => {
    const user = userEvent.setup()
    render(<PackageForm {...defaultProps} />)
    const toggle = screen.getByRole('switch', { name: /metric.*imperial/i })
    await user.click(toggle)
    expect(defaultProps.onDisplayUnitChange).toHaveBeenCalledWith('imperial')
  })

  it('shows field error and does not call sort when width is zero on submit', async () => {
    const user = userEvent.setup()
    render(<PackageForm {...defaultProps} />)
    await user.type(screen.getByLabelText(/Width/), '0')
    await user.type(screen.getByLabelText(/Height/), '10')
    await user.type(screen.getByLabelText(/Length/), '10')
    await user.type(screen.getByLabelText(/Mass/), '10')
    fireEvent.submit(screen.getByRole('button', { name: /submit/i }))
    await waitFor(() => {
      expect(screen.getByText('Must be greater than zero')).toBeInTheDocument()
    })
    expect(defaultProps.onSuccess).not.toHaveBeenCalled()
  })

  it('calls onSuccess and clears form on valid submit', async () => {
    const user = userEvent.setup()
    render(<PackageForm {...defaultProps} />)
    await user.type(screen.getByLabelText(/Width/), '10')
    await user.type(screen.getByLabelText(/Height/), '10')
    await user.type(screen.getByLabelText(/Length/), '10')
    await user.type(screen.getByLabelText(/Mass/), '10')
    fireEvent.submit(screen.getByRole('button', { name: /submit/i }))
    await waitFor(() => {
      expect(defaultProps.onSuccess).toHaveBeenCalledWith(
        expect.objectContaining({
          dimensions: { width: 10, height: 10, length: 10, mass: 10 },
          category: 'STANDARD',
        })
      )
    })
    expect(screen.getByLabelText(/Width/)).toHaveValue('')
  })

  it('Clear button clears all fields', async () => {
    const user = userEvent.setup()
    render(<PackageForm {...defaultProps} />)
    await user.type(screen.getByLabelText(/Width/), '5')
    await user.type(screen.getByLabelText(/Height/), '5')
    await user.click(screen.getByRole('button', { name: /clear/i }))
    expect(screen.getByLabelText(/Width/)).toHaveValue('')
    expect(screen.getByLabelText(/Height/)).toHaveValue('')
  })

  it('calls onError when sort throws', async () => {
    const sortModule = await import('../lib/sort')
    vi.spyOn(sortModule, 'sort').mockImplementation(() => {
      throw new Error('Simulated error')
    })
    const user = userEvent.setup()
    render(<PackageForm {...defaultProps} />)
    await user.type(screen.getByLabelText(/Width/), '10')
    await user.type(screen.getByLabelText(/Height/), '10')
    await user.type(screen.getByLabelText(/Length/), '10')
    await user.type(screen.getByLabelText(/Mass/), '10')
    fireEvent.submit(screen.getByRole('button', { name: /submit/i }))
    await waitFor(() => {
      expect(defaultProps.onError).toHaveBeenCalledWith('Simulated error')
    })
    vi.restoreAllMocks()
  })
})
