import { asNumber, asPlainObject, isCharId, readDefaultProfile } from './collectorSavedVars'
import type { AntiquityProgress } from '@shared/types'

/**
 * Reads each realm's antiquity progress from WhatShouldIDoDataCollector.lua's
 * `.antiquities` (see the addon's data/Antiquities.lua). Antiquities are shared by the
 * whole account on a realm, so this sits on the realm bucket like Champion Points.
 * Returns account -> realm -> progress.
 */
export async function extractAntiquities(filePath: string): Promise<Map<string, Map<string, AntiquityProgress>>> {
  const result = new Map<string, Map<string, AntiquityProgress>>()

  const defaultProfile = await readDefaultProfile(filePath)
  if (!defaultProfile) return result

  for (const [accountName, accountValue] of Object.entries(defaultProfile)) {
    const accountWide = asPlainObject(asPlainObject(accountValue)?.['$AccountWide'])
    if (!accountName.startsWith('@') || !accountWide) continue

    const byRealm = new Map<string, AntiquityProgress>()
    for (const [realmName, realmValue] of Object.entries(accountWide)) {
      const antiquities = asPlainObject(asPlainObject(realmValue)?.['antiquities'])
      const coin = asPlainObject(antiquities?.['coin'])
      if (!antiquities || !coin) continue

      const treasures: AntiquityProgress['treasures'] = []
      for (const [id, value] of Object.entries(asPlainObject(antiquities['treasures']) ?? {})) {
        const recovered = asNumber(asPlainObject(value)?.['recovered'])
        if (recovered === null) continue
        treasures.push({ id: Number(id), recovered: recovered > 0 })
      }

      byRealm.set(realmName, {
        coinRecovered: (asNumber(coin['recovered']) ?? 0) > 0,
        coinHasLead: coin['hasLead'] === true,
        treasures
      })
    }
    if (byRealm.size > 0) result.set(accountName, byRealm)
  }

  return result
}

// Whether each character's Scrying skill is high enough for the Al-esh Ascension Coin.
export async function extractCoinScrying(filePath: string): Promise<Map<string, boolean>> {
  const result = new Map<string, boolean>()

  const defaultProfile = await readDefaultProfile(filePath)
  if (!defaultProfile) return result

  for (const accountValue of Object.values(defaultProfile)) {
    const accountWide = asPlainObject(asPlainObject(accountValue)?.['$AccountWide'])
    for (const realmValue of Object.values(accountWide ?? {})) {
      for (const [charId, charValue] of Object.entries(asPlainObject(realmValue) ?? {})) {
        if (!isCharId(charId)) continue
        const canScry = asPlainObject(charValue)?.['canScryCoin']
        if (typeof canScry === 'boolean') result.set(charId, canScry)
      }
    }
  }

  return result
}
