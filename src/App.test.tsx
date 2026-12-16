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
})
