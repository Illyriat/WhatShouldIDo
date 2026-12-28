import { describe, it, expect, afterEach } from 'vitest'
import { extractAntiquities, extractCoinScrying } from '../../../src/main/eso/antiquitiesExtractor'
import { createLuaFixtureWriter } from './testLuaFixture'

const fixture = createLuaFixtureWriter()
afterEach(fixture.cleanup)

const write = (realms: string): Promise<string> =>
  fixture.write(
    'WhatShouldIDoDataCollector.lua',
    `WhatShouldIDoDataCollectorVars={["Default"]={["@TestAccount"]={["$AccountWide"]={["version"]=1,${realms}}}}}`
  )

describe('extractAntiquities', () => {
  it('reads coin and treasure progress separately for each realm', async () => {
    const file = await write(
      `["NA Megaserver"]={["antiquities"]={["coin"]={["recovered"]=0,["hasLead"]=true},["treasures"]={` +
        `[18]={["name"]="A",["zoneId"]=1,["recovered"]=3},[19]={["name"]="B",["zoneId"]=1,["recovered"]=0}}}},` +
        `["EU Megaserver"]={["antiquities"]={["coin"]={["recovered"]=1,["hasLead"]=false},["treasures"]={}}}`
    )
    const realms = (await extractAntiquities(file)).get('@TestAccount')
    expect(realms?.get('NA Megaserver')).toEqual({
      coinRecovered: false,
      coinHasLead: true,
      treasures: [
        { id: 18, recovered: true },
        { id: 19, recovered: false }
      ]
    })
    expect(realms?.get('EU Megaserver')).toEqual({ coinRecovered: true, coinHasLead: false, treasures: [] })
  })

  it('skips a realm recorded by an older addon version', async () => {
    const file = await write(`["NA Megaserver"]={["championPoints"]=810}`)
    expect((await extractAntiquities(file)).size).toBe(0)
  })
})

describe('extractCoinScrying', () => {
  it('reads the flag per character and leaves out characters without it', async () => {
    const file = await write(
      `["NA Megaserver"]={["1001"]={["canScryCoin"]=true},["1002"]={["canScryCoin"]=false},["1003"]={["name"]="C"}}`
    )
    expect(await extractCoinScrying(file)).toEqual(new Map([['1001', true], ['1002', false]]))
  })
})
