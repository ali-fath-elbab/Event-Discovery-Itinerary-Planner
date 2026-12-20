import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'

import CheckoutPage from '../frontend/src/pages/CheckoutPage.jsx'
import { demoBooking } from '../frontend/src/data/checkout.js'
import { useAppData } from '../frontend/src/context/AppDataContext.jsx'

vi.mock('../frontend/src/context/AppDataContext.jsx', () => ({
  useAppData: vi.fn(),
}))

function setupAppData() {
  const confirmBooking = vi.fn()
  const showToast = vi.fn()

  useAppData.mockReturnValue({
    activeUser: null,
    profile: null,
    confirmBooking,
    promoCodes: {},
    showToast,
  })

  return { confirmBooking, showToast }
}

function renderCheckout(state = demoBooking) {
  return render(
    <MemoryRouter
      initialEntries={[
        {
          pathname: '/checkout',
          state,
        },
      ]}
    >
      <CheckoutPage />
    </MemoryRouter>,
  )
}

describe('CheckoutPage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('displays validation errors and does not confirm an invalid booking', async () => {
    const user = userEvent.setup()
    const { confirmBooking } = setupAppData()

    renderCheckout()

    await user.click(
      screen.getByRole('button', { name: /Confirm & Pay/ }),
    )

    expect(screen.getByRole('alert')).toHaveTextContent(
      'Check the highlighted fields before confirming your order.',
    )

    expect(
      screen.getByText('Enter your first and last name.'),
    ).toBeInTheDocument()

    expect(
      screen.getByText('Enter a valid email address.'),
    ).toBeInTheDocument()

    expect(
      screen.getByText('Enter a valid Egyptian mobile number.'),
    ).toBeInTheDocument()

    expect(confirmBooking).not.toHaveBeenCalled()
    expect(screen.getByLabelText('Full Name (First & Last)')).toHaveFocus()
  })

  it('conditionally displays the courier address field', async () => {
    const user = userEvent.setup()
    setupAppData()

    renderCheckout()

    expect(screen.queryByLabelText('Delivery address')).not.toBeInTheDocument()

    await user.click(
      screen.getByRole('radio', {
        name: /Paper Ticket Delivery \/ Courier/,
      }),
    )

    expect(screen.getByLabelText('Delivery address')).toBeInTheDocument()

    await user.click(
      screen.getByRole('radio', {
        name: /Digital E-Ticket/,
      }),
    )

    expect(screen.queryByLabelText('Delivery address')).not.toBeInTheDocument()
  })

  it('shows a message when no booking is provided', () => {
    renderCheckout(null)

    expect(
      screen.getByRole('heading', { name: 'No tickets selected' }),
    ).toBeInTheDocument()

    expect(
      screen.getByRole('link', { name: 'Browse events' }),
    ).toHaveAttribute('href', '/events')

    expect(
      screen.queryByRole('button', { name: /Confirm & Pay/ }),
    ).not.toBeInTheDocument()
  })
})
