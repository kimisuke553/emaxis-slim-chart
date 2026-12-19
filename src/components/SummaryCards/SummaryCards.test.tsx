import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { FUNDS } from '../../constants/funds'
import { SummaryCards } from './SummaryCards'

const [sp500] = FUNDS

describe('SummaryCards', () => {
  it('最新の基準価額、基準日、期間の騰落率を表示する', () => {
    render(
      <SummaryCards
        summaries={[
          {
            fund: sp500,
            start: { date: '2025-12-15', nav: 38937 },
            latest: { date: '2026-12-15', nav: 41752 },
            changeRate: 7.2296,
          },
        ]}
      />,
    )

    const card = screen.getByRole('listitem')

    expect(
      within(card).getByRole('heading', {
        name: 'eMAXIS Slim 米国株式（S&P500）',
      }),
    ).toBeInTheDocument()
    expect(card).toHaveTextContent('41,752円')
    expect(card).toHaveTextContent('2026/12/15')
    expect(card).toHaveTextContent('+7.23%')
    expect(card).toHaveTextContent('（2025/12/15 から）')
  })
})
