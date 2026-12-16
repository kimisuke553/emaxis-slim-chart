import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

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
})
