import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { SegmentedControl } from './SegmentedControl'

const options = [
  { value: 'daily', label: '日別' },
  { value: 'monthly', label: '月別' },
] as const

describe('SegmentedControl', () => {
  it('見出しと選択肢を表示し、value の選択肢が選ばれている', () => {
    render(
      <SegmentedControl
        legend="粒度"
        name="granularity"
        options={options}
        value="daily"
        onChange={() => {}}
      />,
    )

    expect(screen.getByRole('group', { name: '粒度' })).toBeInTheDocument()
    expect(screen.getByRole('radio', { name: '日別' })).toBeChecked()
    expect(screen.getByRole('radio', { name: '月別' })).not.toBeChecked()
  })

  it('選択肢を押すと、その値を渡す', async () => {
    const user = userEvent.setup()
    const handleChange = vi.fn()
    render(
      <SegmentedControl
        legend="粒度"
        name="granularity"
        options={options}
        value="daily"
        onChange={handleChange}
      />,
    )

    await user.click(screen.getByRole('radio', { name: '月別' }))

    expect(handleChange).toHaveBeenCalledWith('monthly')
  })

  it('disabled の選択肢は選べない', async () => {
    const user = userEvent.setup()
    const handleChange = vi.fn()
    render(
      <SegmentedControl
        legend="粒度"
        name="granularity"
        options={[
          { value: 'daily', label: '日別' },
          { value: 'monthly', label: '月別', disabled: true },
        ]}
        value="daily"
        onChange={handleChange}
      />,
    )

    await user.click(screen.getByRole('radio', { name: '月別' }))

    expect(screen.getByRole('radio', { name: '月別' })).toBeDisabled()
    expect(handleChange).not.toHaveBeenCalled()
  })
})
