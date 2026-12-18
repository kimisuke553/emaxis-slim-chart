import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { FUNDS } from '../../constants/funds'
import { FundSelector } from './FundSelector'

describe('FundSelector', () => {
  it('選ばれているファンドにチェックが付く', () => {
    render(
      <FundSelector
        funds={FUNDS}
        selectedCodes={['253266']}
        onChange={() => {}}
      />,
    )

    expect(
      screen.getByRole('checkbox', { name: '米国株式（S&P500）' }),
    ).toBeChecked()
    expect(
      screen.getByRole('checkbox', {
        name: '全世界株式（オール・カントリー）',
      }),
    ).not.toBeChecked()
  })

  it('チェックを付けると、funds の並び順でコードを渡す', async () => {
    const user = userEvent.setup()
    const handleChange = vi.fn()
    render(
      <FundSelector
        funds={FUNDS}
        selectedCodes={['253425']}
        onChange={handleChange}
      />,
    )

    await user.click(
      screen.getByRole('checkbox', { name: '米国株式（S&P500）' }),
    )

    expect(handleChange).toHaveBeenCalledWith(['253266', '253425'])
  })

  it('チェックを外すと、そのコードを除いて渡す', async () => {
    const user = userEvent.setup()
    const handleChange = vi.fn()
    render(
      <FundSelector
        funds={FUNDS}
        selectedCodes={['253266', '253425']}
        onChange={handleChange}
      />,
    )

    await user.click(
      screen.getByRole('checkbox', { name: '米国株式（S&P500）' }),
    )

    expect(handleChange).toHaveBeenCalledWith(['253425'])
  })
})
