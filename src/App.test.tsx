import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App'
import { fetchNavHistory } from './services/fetchNavHistory'
import type { NavHistories } from './types/nav'

// 通信はせず、fetchNavHistory を「決まった値を返す関数」に差し替える
vi.mock('./services/fetchNavHistory')

const HISTORIES: NavHistories = {
  '253266': [
    { date: '2025-12-15', nav: 40000 },
    { date: '2026-11-30', nav: 42000 },
    { date: '2026-12-15', nav: 41752 },
  ],
  '253425': [
    { date: '2025-12-15', nav: 32000 },
    { date: '2026-11-30', nav: 36000 },
    { date: '2026-12-15', nav: 35476 },
  ],
}

beforeEach(() => {
  vi.mocked(fetchNavHistory).mockReset()
  vi.mocked(fetchNavHistory).mockImplementation((fundCode) =>
    Promise.resolve(HISTORIES[fundCode]),
  )
})

describe('App', () => {
  it('サイトの見出しを表示する', () => {
    render(<App />)

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'eMAXIS Slim 基準価額チャート',
      }),
    ).toBeInTheDocument()
  })

  it('データの出典と、勧誘が目的ではないことを表示する', () => {
    render(<App />)

    const footer = screen.getByRole('contentinfo')

    expect(footer).toHaveTextContent('三菱UFJアセットマネジメント株式会社')
    expect(footer).toHaveTextContent(
      '特定の金融商品の勧誘や、投資の助言を目的とするものではありません',
    )
  })

  it('読み込み中の表示のあと、グラフを表示する', async () => {
    render(<App />)

    expect(screen.getByRole('status')).toHaveTextContent(
      '基準価額を読み込んでいます',
    )

    expect(await screen.findByRole('figure')).toBeInTheDocument()
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('取得に失敗したらエラーを表示し、ボタンでもう一度取得できる', async () => {
    const user = userEvent.setup()
    vi.mocked(fetchNavHistory).mockRejectedValueOnce(
      new Error('基準価額を取得できませんでした（HTTP 502）'),
    )
    render(<App />)

    expect(await screen.findByRole('alert')).toHaveTextContent('HTTP 502')

    await user.click(screen.getByRole('button', { name: 'もう一度読み込む' }))

    expect(await screen.findByRole('figure')).toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  it('ファンドのチェックを外すと、グラフの凡例からそのファンドが消える', async () => {
    const user = userEvent.setup()
    render(<App />)
    const figure = await screen.findByRole('figure')

    expect(within(figure).getByText('米国株式（S&P500）')).toBeInTheDocument()

    await user.click(
      screen.getByRole('checkbox', { name: '米国株式（S&P500）' }),
    )

    expect(
      within(screen.getByRole('figure')).queryByText('米国株式（S&P500）'),
    ).not.toBeInTheDocument()
    expect(
      within(screen.getByRole('figure')).getByText(
        '全世界株式（オール・カントリー）',
      ),
    ).toBeInTheDocument()
  })

  it('ファンドを 1 つも選んでいないときは、選ぶように促す', async () => {
    const user = userEvent.setup()
    render(<App />)
    await screen.findByRole('figure')

    await user.click(
      screen.getByRole('checkbox', { name: '米国株式（S&P500）' }),
    )
    await user.click(
      screen.getByRole('checkbox', {
        name: '全世界株式（オール・カントリー）',
      }),
    )

    expect(
      screen.getByText('ファンドを 1 つ以上選んでください。'),
    ).toBeInTheDocument()
    expect(screen.queryByRole('figure')).not.toBeInTheDocument()
  })

  it('月別にすると「1か月」は選べなくなり、選んでいた場合は「6か月」に切り替わる', async () => {
    const user = userEvent.setup()
    render(<App />)
    await screen.findByRole('figure')
    await user.click(screen.getByRole('radio', { name: '1か月' }))

    await user.click(screen.getByRole('radio', { name: '月別' }))

    expect(screen.getByRole('radio', { name: '1か月' })).toBeDisabled()
    expect(screen.getByRole('radio', { name: '6か月' })).toBeChecked()
  })

  it('ファンドごとに、最新の基準価額を表示する', async () => {
    render(<App />)

    expect(await screen.findByText('41,752円')).toBeInTheDocument()
    expect(screen.getByText('35,476円')).toBeInTheDocument()
  })

  it('期間を変えると、期間の騰落率が変わる', async () => {
    const user = userEvent.setup()
    render(<App />)
    await screen.findByRole('figure')

    // 1 年: 40000 → 41752 で +4.38%
    expect(screen.getByText('+4.38%')).toBeInTheDocument()

    await user.click(screen.getByRole('radio', { name: '1か月' }))

    // 1 か月: 42000 → 41752 で -0.59%
    expect(screen.getByText('-0.59%')).toBeInTheDocument()
  })
})
