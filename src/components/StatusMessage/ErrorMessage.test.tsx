import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { ErrorMessage } from './ErrorMessage'

describe('ErrorMessage', () => {
  it('エラーの内容を表示する', () => {
    render(<ErrorMessage message="通信に失敗しました" onRetry={() => {}} />)

    expect(screen.getByRole('alert')).toHaveTextContent('通信に失敗しました')
  })

  it('ボタンを押すと onRetry を呼ぶ', async () => {
    const user = userEvent.setup()
    const handleRetry = vi.fn()
    render(<ErrorMessage message="通信に失敗しました" onRetry={handleRetry} />)

    await user.click(screen.getByRole('button', { name: 'もう一度読み込む' }))

    expect(handleRetry).toHaveBeenCalledTimes(1)
  })
})
