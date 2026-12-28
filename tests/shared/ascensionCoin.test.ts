import { describe, it, expect } from 'vitest'
import { COIN_ZONES, getCoinProgress, getEarnedCoins } from '../../src/shared/ascensionCoin'
import type { AntiquityProgress } from '../../src/shared/types'

function progressWith(recovered: (id: number) => boolean, overrides: Partial<AntiquityProgress> = {}): AntiquityProgress {
  return {
    coinRecovered: false,
    coinHasLead: false,
    treasures: COIN_ZONES.flatMap((z) => z.treasures.map(({ id }) => ({ id, recovered: recovered(id) }))),
    ...overrides
  }
}

describe('COIN_ZONES', () => {
  it('lists every zone and treasure once', () => {
    const ids = COIN_ZONES.flatMap((z) => z.treasures.map((t) => t.id))
    expect(new Set(COIN_ZONES.map((z) => z.zone)).size).toBe(COIN_ZONES.length)
    expect(new Set(ids).size).toBe(COIN_ZONES.length * 3)
  })
})

describe('getCoinProgress', () => {
  it('offers the first treasure in each zone and locks the later ones', () => {
    const result = getCoinProgress(progressWith(() => false))
    expect(result.stage).toBe('treasures')
    expect(result.found).toBe(0)
    for (const zone of result.zones) expect(zone.treasures.map((t) => t.status)).toEqual(['next', 'locked', 'locked'])
  })

  it('moves on to the second treasure once the first is excavated', () => {
    const first = COIN_ZONES[0].treasures[0].id
    const zone = getCoinProgress(progressWith((id) => id === first)).zones[0]
    expect(zone.treasures.map((t) => t.status)).toEqual(['done', 'next', 'locked'])
  })

  it('points at the coin collection once every treasure is excavated', () => {
    const result = getCoinProgress(progressWith(() => true))
    expect(result.stage).toBe('examine')
    expect(result.zones.every((z) => z.complete)).toBe(true)
  })

  it('puts the lead, then the finished coin, ahead of the treasure count', () => {
    expect(getCoinProgress(progressWith(() => true, { coinHasLead: true })).stage).toBe('scry')
    expect(getCoinProgress(progressWith(() => false, { coinRecovered: true, coinHasLead: true })).stage).toBe('complete')
  })

  it('reports a treasure the addon did not record as unknown, never as done', () => {
    const result = getCoinProgress({ coinRecovered: false, coinHasLead: false, treasures: [] })
    expect(result.unknown).toBe(result.total)
    expect(result.stage).toBe('treasures')
    expect(result.zones.some((z) => z.complete)).toBe(false)
  })
})

describe('getEarnedCoins', () => {
  it('returns only the account and server pairs that have excavated the coin', () => {
    const earned = progressWith(() => true, { coinRecovered: true })
    const notYet = progressWith(() => true, { coinHasLead: true })
    const result = getEarnedCoins([
      { accountName: '@a', antiquities: { EU: earned, NA: notYet } },
      { accountName: '@b', antiquities: { EU: earned } },
      { accountName: '@c', antiquities: {} }
    ])
    expect(result.map((c) => [c.accountName, c.server])).toEqual([['@a', 'EU'], ['@b', 'EU']])
    expect(new Set(result.map((c) => c.noticeId)).size).toBe(2)
  })
})
