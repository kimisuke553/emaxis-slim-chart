import { render, screen } from '@testing-library/react'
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
})
