import { describe, expect, it } from 'vitest'
import { parseNavCsv } from './parseNavCsv'

const HEADER =
  '基準日,基準価額(円),基準価額（分配金再投資）(円),分配金（税引前）(円),純資産総額（億円）'

/** テスト用の CSV を組み立てる。実物と同じく改行は CRLF、末尾にも改行がある */
function buildCsv(rows: string[]): string {
  return ['ｅＭＡＸＩＳ Ｓｌｉｍ テスト', HEADER, ...rows, ''].join('\r\n')
}

describe('parseNavCsv', () => {
  it('基準日を ISO 形式に、基準価額を数値に変換する', () => {
    const csv = buildCsv([
      '2018/07/03,10038,10038,,0.01',
      '2018/07/04,9936,9936,,0.01',
    ])

    expect(parseNavCsv(csv)).toEqual([
      { date: '2018-07-03', nav: 10038 },
      { date: '2018-07-04', nav: 9936 },
    ])
  })

  it('改行が LF だけでも読める', () => {
    const csv = buildCsv(['2018/07/03,10038,10038,,0.01']).replaceAll(
      '\r\n',
      '\n',
    )

    expect(parseNavCsv(csv)).toEqual([{ date: '2018-07-03', nav: 10038 }])
  })

  it('空行は読み飛ばす', () => {
    const csv = buildCsv([
      '2018/07/03,10038,10038,,0.01',
      '',
      '2018/07/04,9936,9936,,0.01',
    ])

    expect(parseNavCsv(csv)).toHaveLength(2)
  })

  it('日付の古い順に並べ替える', () => {
    const csv = buildCsv([
      '2018/07/04,9936,9936,,0.01',
      '2018/07/03,10038,10038,,0.01',
    ])

    expect(parseNavCsv(csv).map((point) => point.date)).toEqual([
      '2018-07-03',
      '2018-07-04',
    ])
  })

  it('見出しが想定と違うときはエラーにする', () => {
    const html = '<!DOCTYPE html>\r\n<html lang="ja">\r\n</html>'

    expect(() => parseNavCsv(html)).toThrow('CSV の見出しが想定と違います')
  })

  it('読み取れない行があるときは、行番号つきでエラーにする', () => {
    const csv = buildCsv(['2018/07/03,10038,10038,,0.01', '2018-07-04,abc'])

    expect(() => parseNavCsv(csv)).toThrow(
      'CSV の 4 行目を読み取れませんでした',
    )
  })

  it('基準価額が空の行はエラーにする', () => {
    const csv = buildCsv(['2018/07/03,,10038,,0.01'])

    expect(() => parseNavCsv(csv)).toThrow(
      'CSV の 3 行目を読み取れませんでした',
    )
  })

  it('データが 1 行もないときはエラーにする', () => {
    expect(() => parseNavCsv(buildCsv([]))).toThrow(
      'CSV に基準価額のデータがありません',
    )
  })
})
