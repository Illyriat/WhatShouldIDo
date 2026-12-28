import type { Account, AntiquityProgress } from './types'

export interface CoinTreasure {
  // The game's antiquity id, the same in every client language.
  id: number
  name: string
}

/**
 * What the Al-esh Ascension Coin achievement needs. Every zone has a chain of three
 * treasures (green, blue, purple): the first can be scried with no lead, and excavating
 * each one unlocks the next. Once every zone's chain is finished, the Curious Coin
 * Collection appears on the top floor of the Antiquarian Circle in Solitude and gives the
 * coin's lead. A newly released zone adds its own chain to the list.
 *
 * Source: UESP Online:Antiquity_Leads. Its other "Treasure" rows (dropped or event leads)
 * aren't part of a zone's chain, so they're left out. Ids and names were read from the game.
 * One excavation of each is enough; codex entries don't count toward it.
 */
export interface CoinZone {
  zone: string
  // In excavation order.
  treasures: [CoinTreasure, CoinTreasure, CoinTreasure]
}

export const COIN_ZONES: CoinZone[] = [
  { zone: "Khenarthi's Roost", treasures: [
    { id: 198, name: 'Khenarthi Skooma Pipe' },
    { id: 199, name: 'Ancient Fishing Rod' },
    { id: 200, name: "Pilazjo's Training Blade" }
  ] },
  { zone: 'Auridon', treasures: [
    { id: 183, name: 'Festival of Defiance Token' },
    { id: 184, name: 'Scale-Etched Slither Pipe' },
    { id: 185, name: 'Aquiline Calian Sphere' }
  ] },
  { zone: 'Grahtwood', treasures: [
    { id: 186, name: 'Bosmer Hunting Horn' },
    { id: 187, name: 'Ayleid Statuette' },
    { id: 188, name: 'Shattered Camoran Antler Crown' }
  ] },
  { zone: 'Greenshade', treasures: [
    { id: 189, name: 'Ancient Fertility Totem' },
    { id: 190, name: 'Protective Tar Warding Sigil' },
    { id: 191, name: 'Den of the Eldest Shoes' }
  ] },
  { zone: 'Malabal Tor', treasures: [
    { id: 192, name: "Spinner's Singing Bone" },
    { id: 193, name: 'Jeweled Ayleid Scabbard' },
    { id: 194, name: "Silvenar's Scepter" }
  ] },
  { zone: "Reaper's March", treasures: [
    { id: 195, name: 'Two Moons Censer' },
    { id: 196, name: "Hunt-Lord's Djerid" },
    { id: 197, name: "Mane's Frayed Crown" }
  ] },
  { zone: "Stros M'Kai", treasures: [
    { id: 156, name: 'Hunding Sextant' },
    { id: 157, name: 'Goblin Steam Mill' },
    { id: 158, name: 'Dwemer Astrological Charts' }
  ] },
  { zone: 'Betnikh', treasures: [
    { id: 159, name: 'Orcish Siege Gear' },
    { id: 160, name: 'Ayleid Tendrilled Eye' },
    { id: 161, name: 'Cornerstone of Reman II' }
  ] },
  { zone: 'Glenumbra', treasures: [
    { id: 141, name: 'Manmer Coupled Idol' },
    { id: 142, name: 'Rislav Tryptic Panel' },
    { id: 143, name: 'Phynastic Scroll Case' }
  ] },
  { zone: 'Stormhaven', treasures: [
    { id: 144, name: 'Secession Stamp Block' },
    { id: 145, name: 'Nedic Hex Totem' },
    { id: 146, name: 'Direnni Palatial Art' }
  ] },
  { zone: 'Rivenspire', treasures: [
    { id: 147, name: 'House Tamrith Official Seal' },
    { id: 148, name: 'Northpoint Founding Coin' },
    { id: 149, name: 'Spire of Erokii Frieze' }
  ] },
  { zone: "Alik'r Desert", treasures: [
    { id: 150, name: 'Satakal Skinrazer' },
    { id: 151, name: 'Na-Totambu Two-Finger Gauntlet' },
    { id: 152, name: 'Hegathe Divining Rod' }
  ] },
  { zone: 'Bangkorai', treasures: [
    { id: 153, name: "St. Pelin's Clod" },
    { id: 154, name: 'Wyrd Root Figure' },
    { id: 155, name: 'Dwemer Trade Bar' }
  ] },
  { zone: 'Bleakrock Isle', treasures: [
    { id: 177, name: 'Rune-carved Steering Oar' },
    { id: 178, name: 'Cloven Ritual Mask' },
    { id: 179, name: 'High King Sunstone' }
  ] },
  { zone: 'Bal Foyen', treasures: [
    { id: 180, name: 'Basalt Table-Game Set' },
    { id: 181, name: 'Great House Gold Chalice' },
    { id: 182, name: 'Resdayni Signet Ring' }
  ] },
  { zone: 'Stonefalls', treasures: [
    { id: 162, name: 'Nedic Wineskin' },
    { id: 163, name: 'Bronzed War Horn' },
    { id: 164, name: 'Chimer Military Insignia' }
  ] },
  { zone: 'Deshaan', treasures: [
    { id: 165, name: 'Coiled Snake Candlestick' },
    { id: 166, name: 'Torn Netch-leather Mask' },
    { id: 167, name: 'Brittle Linen Pilgrimage Map' }
  ] },
  { zone: 'Shadowfen', treasures: [
    { id: 168, name: "Child's Ragged Tree Doll" },
    { id: 169, name: 'Silver Wish Medallion' },
    { id: 170, name: 'Onyx Shadowscale Scroll Case' }
  ] },
  { zone: 'Eastmarch', treasures: [
    { id: 174, name: 'Nord Copper Shield Boss' },
    { id: 175, name: 'Wolf-head Brooch' },
    { id: 176, name: 'Royal Ivory Hilt' }
  ] },
  { zone: 'The Rift', treasures: [
    { id: 171, name: "Augur's Bones" },
    { id: 172, name: "Akaviri Lord's Banner" },
    { id: 173, name: "Giant Chieftain's Crown" }
  ] },
  { zone: 'Coldharbour', treasures: [
    { id: 204, name: "Tormentor's Roller" },
    { id: 205, name: 'Inert Daedric Manacles' },
    { id: 206, name: 'Shattered Iron Maiden' }
  ] },
  { zone: 'Craglorn', treasures: [
    { id: 207, name: "Watcher's Ritual Stole" },
    { id: 208, name: 'Cracked Serpent Pendant' },
    { id: 209, name: 'Sacrificed Weapon of the Four' }
  ] },
  { zone: 'Eyevea', treasures: [
    { id: 246, name: 'Yellowed Grummite Pearl' },
    { id: 247, name: 'Sheogorath Madness Cube' },
    { id: 248, name: 'Inert Daedric Spellstone' }
  ] },
  { zone: 'Wrothgar', treasures: [
    { id: 213, name: 'Armless Stone Effigy' },
    { id: 214, name: 'Worn Orcish Cauldron' },
    { id: 215, name: 'Orsinium Cracked Iron Bell' }
  ] },
  { zone: "Hew's Bane", treasures: [
    { id: 216, name: "Halved Lion's Mane Wig Piece" },
    { id: 217, name: 'Coiled Serpent Lock' },
    { id: 218, name: 'Portrait of Lady Vadaya' }
  ] },
  { zone: 'Gold Coast', treasures: [
    { id: 219, name: 'Ornate Nose Ring' },
    { id: 220, name: 'Water-worn Anvil Bust' },
    { id: 221, name: 'Book of Dark Rites' }
  ] },
  { zone: 'Vvardenfell', treasures: [
    { id: 222, name: 'Refitted Dwarven Rod' },
    { id: 223, name: 'Massive Ash-herder Grapnel' },
    { id: 224, name: 'Bleeding Beetle Door Lock' }
  ] },
  { zone: 'Clockwork City', treasures: [
    { id: 225, name: 'Series Two Animo Core' },
    { id: 226, name: "Apostle's Scourge" },
    { id: 227, name: 'Elegiac Vessel' }
  ] },
  { zone: 'Summerset', treasures: [
    { id: 228, name: 'Apraxic Decanter' },
    { id: 229, name: "Jurisreeve's Eye" },
    { id: 230, name: "Kinlord's Tree of Aldmeris" }
  ] },
  { zone: 'Artaeum', treasures: [
    { id: 243, name: 'Faded Psijic Folio' },
    { id: 244, name: 'Warped Scrying Dipper' },
    { id: 245, name: "Ritemaster's Slate" }
  ] },
  { zone: 'Murkmire', treasures: [
    { id: 231, name: 'Naga Skull-Trap' },
    { id: 232, name: "Stone-Chief's Xul-Vaat" },
    { id: 233, name: 'Vakka Bok Sun Bowl' }
  ] },
  { zone: 'Northern Elsweyr', treasures: [
    { id: 234, name: 'Faded Khajiit Claw' },
    { id: 235, name: 'Khajiit Plague Mask' },
    { id: 236, name: 'Khajiit Prayer Cloth' }
  ] },
  { zone: 'Southern Elsweyr', treasures: [
    { id: 237, name: 'Spiked Scalebreaker Bolt' },
    { id: 238, name: 'Meteoric-Iron Pavise' },
    { id: 239, name: 'Ancient Dragonguard Lure' }
  ] },
  { zone: 'Western Skyrim', treasures: [
    { id: 240, name: 'Nord Scrimshaw Pendant' },
    { id: 241, name: 'Silvered Nord Drinking Horn' },
    { id: 242, name: "King's Belt Plate" }
  ] },
  { zone: 'The Reach', treasures: [
    { id: 356, name: 'Reach Trail Maker' },
    { id: 357, name: 'Ancient Extraction Tool' },
    { id: 358, name: 'Spear Tip of the Reach King' }
  ] },
  { zone: 'Blackwood', treasures: [
    { id: 377, name: "Imperial Legionary's Spade" },
    { id: 378, name: 'Shattered Ayleid Cloak Clasp' },
    { id: 379, name: "Saint Kaladas's Plumb Bob" }
  ] },
  { zone: 'The Deadlands', treasures: [
    { id: 430, name: "Kynreeve's Law-Cane" },
    { id: 431, name: 'Mindcleaver Clan Banner' },
    { id: 432, name: 'Ancient Morpholith Chisel' }
  ] },
  { zone: 'High Isle', treasures: [
    { id: 513, name: "Ancient Mariner's Sextant" },
    { id: 514, name: 'Stonelore Circle Effigy' },
    { id: 515, name: 'Orichalcum Burial Urn' }
  ] },
  { zone: 'Galen', treasures: [
    { id: 517, name: 'Thrassian Crystal Shard' },
    { id: 518, name: 'Draoife Runic Chit' },
    { id: 519, name: 'All Flags Armada Scabbard' }
  ] },
  { zone: 'Telvanni Peninsula', treasures: [
    { id: 578, name: 'Vintage Necrom Votive' },
    { id: 579, name: 'Ceremonial Chimer Krater' },
    { id: 580, name: 'Holy Velothi Chausable' }
  ] },
  { zone: 'Apocrypha', treasures: [
    { id: 630, name: 'Seeker Claw Quill' },
    { id: 631, name: 'Vial of Watcher Ink' },
    { id: 632, name: 'Antique Cipher Vestments' }
  ] },
  { zone: 'West Weald', treasures: [
    { id: 684, name: 'Ornate Alessian Decanter' },
    { id: 685, name: 'Crystalcult Hand Mirror' },
    { id: 686, name: 'Gilded Legionary Scabbard' }
  ] },
  { zone: 'Western Solstice', treasures: [
    { id: 747, name: 'Carved Conch Shell Necklace' },
    { id: 748, name: 'Bismuth-laced Ceremonial Basin' },
    { id: 749, name: 'Cracked Chukka-Sei Token' }
  ] },
  { zone: 'Eastern Solstice', treasures: [
    { id: 751, name: 'Stone-Nest Soup Stone' },
    { id: 752, name: 'Antique Xanmeer Carving Tools' },
    { id: 753, name: 'Defaced Molag Bal Effigy' }
  ] }
]

// next: can be scried now. locked: an earlier treasure in the zone comes first.
// unknown: the addon has no record of this antiquity, so it can't be called done or not.
export type TreasureStatus = 'done' | 'next' | 'locked' | 'unknown'

export type CoinStage = 'treasures' | 'examine' | 'scry' | 'complete'

export interface CoinZoneProgress {
  zone: string
  treasures: { id: number; name: string; status: TreasureStatus }[]
  complete: boolean
}

export interface CoinProgress {
  stage: CoinStage
  zones: CoinZoneProgress[]
  found: number
  unknown: number
  total: number
}

export function getCoinProgress(progress: AntiquityProgress): CoinProgress {
  const recoveredById = new Map(progress.treasures.map((t) => [t.id, t.recovered]))

  const zones = COIN_ZONES.map(({ zone, treasures }): CoinZoneProgress => {
    let blocked = false
    const steps = treasures.map(({ id, name }) => {
      const recovered = recoveredById.get(id)
      if (recovered === undefined) return { id, name, status: 'unknown' as const }
      if (recovered) return { id, name, status: 'done' as const }
      const status: TreasureStatus = blocked ? 'locked' : 'next'
      blocked = true
      return { id, name, status }
    })
    return { zone, treasures: steps, complete: steps.every((s) => s.status === 'done') }
  })

  const statuses = zones.flatMap((z) => z.treasures.map((t) => t.status))
  const found = statuses.filter((s) => s === 'done').length
  const unknown = statuses.filter((s) => s === 'unknown').length

  let stage: CoinStage = 'treasures'
  if (progress.coinRecovered) stage = 'complete'
  else if (progress.coinHasLead) stage = 'scry'
  else if (found === statuses.length) stage = 'examine'

  return { stage, zones, found, unknown, total: statuses.length }
}

export interface EarnedCoin {
  accountName: string
  server: string
  // Identifies this account + server's notice once it has been dismissed.
  noticeId: string
}

export function getEarnedCoins(accounts: Pick<Account, 'accountName' | 'antiquities'>[]): EarnedCoin[] {
  return accounts.flatMap(({ accountName, antiquities }) =>
    Object.entries(antiquities)
      .filter(([, progress]) => progress.coinRecovered)
      .map(([server]) => ({ accountName, server, noticeId: `ascension-coin::${accountName}::${server}` }))
  )
}
