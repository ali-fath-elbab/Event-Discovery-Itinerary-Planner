import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import ConfirmModal from '../frontend/src/components/ConfirmModal.jsx'

describe('ConfirmModal', () => {
  it('does not render when closed', () => {
    render(
      <ConfirmModal
        open={false}
        title="Delete event?"
        message="This action cannot be undone."
        onConfirm={vi.fn()}
        onCancel={vi.fn()}
      />,
    )

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('renders its title and message when open', () => {
    render(
      <ConfirmModal
        open
        title="Delete event?"
        message="This action cannot be undone."
        confirmLabel="Delete event"
        cancelLabel="Keep event"
        onConfirm={vi.fn()}
        onCancel={vi.fn()}
      />,
    )

    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Delete event?' }),
    ).toBeInTheDocument()
    expect(
      screen.getByText('This action cannot be undone.'),
    ).toBeInTheDocument()
  })

  it('calls onCancel when the cancel button is clicked', async () => {
    const user = userEvent.setup()
    const onCancel = vi.fn()

    render(
      <ConfirmModal
        open
        title="Delete event?"
        message="Are you sure?"
        cancelLabel="Keep event"
        onConfirm={vi.fn()}
        onCancel={onCancel}
      />,
    )

    await user.click(screen.getByRole('button', { name: 'Keep event' }))

    expect(onCancel).toHaveBeenCalledOnce()
  })

  it('calls onConfirm when the confirm button is clicked', async () => {
    const user = userEvent.setup()
    const onConfirm = vi.fn()

    render(
      <ConfirmModal
        open
        title="Delete event?"
        message="Are you sure?"
        confirmLabel="Delete event"
        onConfirm={onConfirm}
        onCancel={vi.fn()}
      />,
    )

    await user.click(screen.getByRole('button', { name: 'Delete event' }))

    expect(onConfirm).toHaveBeenCalledOnce()
  })

  it('closes with Escape unless the modal is busy', async () => {
    const user = userEvent.setup()
    const onCancel = vi.fn()

    const { rerender } = render(
      <ConfirmModal
        open
        title="Delete event?"
        message="Are you sure?"
        onConfirm={vi.fn()}
        onCancel={onCancel}
      />,
    )

    await user.keyboard('{Escape}')

    expect(onCancel).toHaveBeenCalledOnce()

    onCancel.mockClear()

    rerender(
      <ConfirmModal
        open
        busy
        title="Delete event?"
        message="Are you sure?"
        onConfirm={vi.fn()}
        onCancel={onCancel}
      />,
    )

    expect(screen.getByRole('button', { name: 'Cancel' })).toBeDisabled()
    expect(screen.getByRole('button', { name: /Deleting/ })).toBeDisabled()

    await user.keyboard('{Escape}')

    expect(onCancel).not.toHaveBeenCalled()
  })
})
