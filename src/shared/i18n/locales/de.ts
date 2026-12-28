import type { en } from "./en";

/**
 * Game-data content (dungeon names, alchemy reagents/effects, enchanting runes, music
 * box names/descriptions) intentionally stays in English - see en.ts's header comment.
 */
export const de: typeof en = {
  common: {
    account: "Konto",
    server: "Server",
    refresh: "Aktualisieren",
    refreshTitle:
      "SavedVariables erneut von der Festplatte lesen (ESO schreibt sie nur beim Abmelden oder mit /reloadui)",
    loadingCharacters: "Deine ESO-Charaktere werden geladen…",
    loadingAccounts: "Deine ESO-Konten werden geladen…",
    noCharactersFoundTitle: "Keine Charaktere gefunden",
    noCharactersFoundBody:
      "Installiere und aktiviere das Addon <bold>WhatShouldIDoDataCollector</bold> in ESO und melde dich dann mit mindestens einem Charakter an, damit er deinen Fortschritt aufzeichnen kann.",
    clear: "Leeren",
    character: "Charakter",
    recommended: "Empfohlen",
  },

  sidebar: {
    collapse: "Seitenleiste einklappen",
    expand: "Seitenleiste ausklappen",
    home: "Start",
    dungeonChecklist: "Dungeon-Checkliste",
    allianceRank: "Allianzrang",
    pvp: "PvP",
    campaignTiers: "Kampagnenstufen",
    antiquities: "Antiquitäten",
    ascensionCoin: "Al-esh Ascension Coin",
    crafting: "Handwerk",
    alchemy: "Alchemie",
    enchanting: "Verzaubern",
    collections: "Sammlungen",
    musicBoxes: "Spieluhren",
    achievements: "Erfolge",
    settings: "Einstellungen",
    supportProject: "Projekt unterstützen",
  },

  home: {
    greeting: "Willkommen,",
    couldntLoadTitle: "Gelöbnisdaten konnten nicht geladen werden",
    couldntLoadHint:
      "Stelle sicher, dass das Addon WhatShouldIDoDataCollector in ESO installiert und aktiviert ist und dass du dich mindestens einmal mit aktivem Addon ins Spiel eingeloggt hast.",
  },

  pledges: {
    title: "Heutige Gelöbnisse",
    dlc: "DLC",
    base: "Basis",
    unknownDungeon: "Unbekannt",
    noDataMapped:
      "Für diesen Dungeon sind noch keine Abschlussdaten zugeordnet",
    noDataBadge: "keine Daten",
    noData: "Keine Daten.",
    everyoneDone: "Jeder Charakter hat diesen bereits abgeschlossen.",
    showUpcoming_one: "Kommende Gelöbnisse anzeigen ({{count}} Tag)",
    showUpcoming_other: "Kommende Gelöbnisse anzeigen ({{count}} Tage)",
    tomorrow: "Morgen",
  },

  riding: {
    title: "Reittraining",
    stableMaster: "Stallmeister",
    daily: "TÄGLICH",
    trainingOptions: "Kapazität, Ausdauer oder Geschwindigkeit",
    noneReady: "Aktuell ist kein Charakter bereit fürs Training.",
  },

  wealth: {
    title: "Vermögen",
    totalInRealm: "Gesamt im Realm {{server}}",
    showBreakdown: "Aufschlüsselung anzeigen",
    bank: "Bank",
    byCharacter: "Nach Charakter",
    noCharacters: "Keine Charaktere auf diesem Konto/Server.",
    bankTitle: "{{label}} - gemeinsames kontoübergreifendes Bankguthaben",
    gold: "Gold",
    alliancePoints: "Allianzpunkte",
    telVarStones: "Tel'Var-Steine",
    writVouchers: "Schriebscheine",
    goldShort: "Gold",
    apShort: "AP",
    telVarShort: "Tel'Var",
    writShort: "Schrieb.",
  },

  dungeons: {
    couldntLoadTitle: "Dungeon-Daten konnten nicht geladen werden",
    baseGame: "Basisspiel",
    dlc: "DLC",
    soloDungeons: "Solo-Dungeons",
    arenas: "Arenen",
    noCharacters: "Keine Charaktere zum Anzeigen.",
  },

  allianceRank: {
    couldntLoadTitle: "Charakterdaten konnten nicht geladen werden",
    heading: "Allianzrang:",
    atMaxRank: "{{count}} / {{total}} im Höchstrang",
    rank: "Rang",
    maxRankReached: "Höchstrang erreicht",
    circleAriaLabel:
      "Rang {{rank}}, {{outerPct}}% des Weges zu Rang 50, {{innerPct}}% des aktuellen Rangs",
    apOfTotal: "{{current}} / {{max}} AP",
    apToRank50: "{{remaining}} AP bis Rang 50",
    noDataYet:
      "Noch keine Daten - melde dich mit aktivem Addon <bold>WhatShouldIDoDataCollector</bold> an.",
  },

  campaignTiers: {
    couldntLoadTitle: "Charakterdaten konnten nicht geladen werden",
    campaign: "Kampagne",
    rewardTier: "Belohnungsstufe",
    progress: "Fortschritt zur nächsten Stufe",
    ended: "Kampagne beendet - zum Aktualisieren einloggen",
    noDataYet: "Noch keine Daten - melde dich mit aktivem Addon <bold>WhatShouldIDoDataCollector</bold> an.",
  },

  ascensionCoin: {
    couldntLoadTitle: "Antiquitätendaten konnten nicht geladen werden",
    intro: "Grabe in jedem Gebiet den grünen, blauen und violetten Schatz aus, um die Spur zur Münze freizuschalten. Der Fortschritt gilt für alle deine Charaktere auf einem Server. Jedes neue Gebiet bringt drei weitere Schätze.",
    noDataYet: "Noch keine Antiquitätendaten - aktualisiere das Addon <bold>WhatShouldIDoDataCollector</bold> und melde dich dann einmal an und wieder ab.",
    achievement: "Errungenschaft",
    inProgress: "In Arbeit",
    earned: "Errungenschaft erhalten",
    earnedNotice: "Errungenschaft erhalten: Al-esh Ascension Coin! ({{account}}, {{server}})",
    earnedView: "Ansehen",
    nextStep: "Nächster Schritt",
    stepTreasures: "Die Spur zur Münze gibt es erst, wenn alle {{total}} Schätze ausgegraben sind - noch {{left}} übrig. Erspähe und grabe die unten als „Bereit zum Erspähen“ markierten aus. Jeder schaltet den nächsten in seinem Gebiet frei.",
    stepExamine: "Alle Schätze sind ausgegraben. Geh zum Zirkel der Antiquare in Einsamkeit, Westliches Himmelsrand, und untersuche die Münzsammlung (Curious Coin Collection) auf einer Kommode im obersten Stockwerk, um die Spur zu erhalten.",
    stepScry: "Du hast die Spur. Erspähe die Al-esh Ascension Coin im Westlichen Himmelsrand und grabe sie aus, bevor die Spur abläuft.",
    stepComplete: "Geschafft - du hast die Al-esh Ascension Coin ausgegraben.",
    canScry: "Erspähen-Fertigkeit hoch genug für die Münze (sobald du die Spur hast): {{names}}",
    nobodyCanScry: "Noch kein erfasster Charakter kann die Münze erspähen. Dafür sind Stufe 10 im Erspähen und die passive Fähigkeit Antiquarian Insight V nötig.",
    treasuresFound: "Ausgegrabene Schätze: {{found}} / {{total}}",
    unknownNote: "Nicht erfasst: {{unknown}}. Das Addon hat für diese Schätze keine Daten gefunden, daher können sie nicht geprüft werden.",
    filterZones: "Gebiete filtern",
    remaining: "Verbleibend",
    allZones: "Alle Gebiete",
    noZonesLeft: "Keine Gebiete übrig - alle Schätze sind ausgegraben.",
    zone: "Gebiet",
    green: "1. Grün",
    blue: "2. Blau",
    purple: "3. Violett",
    statusDone: "Ausgegraben",
    statusNext: "Bereit zum Erspähen",
    statusLocked: "Gesperrt",
    statusUnknown: "Nicht erfasst",
  },

  alchemy: {
    pageTitle: "Alchemie",
    intro:
      "Wähle ein Lösungsmittel und 2-3 Reagenzien. Jede Eigenschaft, die von <bold>zwei oder mehr</bold> deiner Reagenzien geteilt wird, wird zu einem aktiven Effekt. Lösungsmittel auf Wasserbasis ergeben <bold>Tränke</bold> (Effekte wirken auf dich); Öle ergeben <bold2>Gifte</bold2> (Effekte wirken auf den getroffenen Gegner).",
    findRecipeByEffect: "Rezept nach Effekt finden",
    pickUpToEffects:
      "Wähle bis zu {{count}} Effekte, die du im Ergebnis haben möchtest",
    combinationsFound_one: "{{count}} {{mode}}-Kombination — beste zuerst",
    combinationsFound_other: "{{count}} {{mode}}-Kombinationen — beste zuerst",
    potion: "Trank",
    poison: "Gift",
    noRecipeFor:
      "Keine Kombination aus 2-3 Reagenzien ergibt <bold>{{effects}}</bold> zusammen{{modeSuffix}}",
    inAPotion: " in einem Trank",
    inAPoison: " in einem Gift",
    loaded: "Geladen",
    use: "Verwenden",
    moreRecipes:
      "+{{count}} weitere — füge einen weiteren Effekt hinzu, um einzugrenzen.",
    potionOrPoison: "Trank oder Gift",
    solvent: "Lösungsmittel",
    anyNotChosen: "Beliebig / nicht gewählt",
    requires: "Erfordert <bold>{{requirement}}</bold>",
    removeReagent: "{{name}} entfernen",
    remove: "Entfernen",
    emptySlot: "Leerer Slot — füge unten ein Reagenz hinzu",
    noSharedTrait:
      "Keine gemeinsame Eigenschaft: <bold>{{names}}</bold> — trägt derzeit nichts zur Mischung bei.",
    reagents: "Reagenzien",
    filterByNameOrEffect: "Nach Name oder Effekt filtern…",
    removeAReagentFirst: "Entferne zuerst ein Reagenz",
    noReagentMatches: "Kein Reagenz entspricht „{{query}}“.",
    resultingPotion: "Ergebnistrank",
    resultingPoison: "Ergebnisgift",
    addTwoReagents:
      "Füge mindestens zwei Reagenzien hinzu, um zu sehen, was du herstellst.",
    noSharedTraits:
      "Diese Reagenzien teilen keine Eigenschaften — diese Kombination ergibt nichts. Versuche Reagenzien mit überlappenden Effekten.",
    harmsYou: "schadet dir",
    helpsTarget: "hilft dem Ziel",
    from: "aus {{names}}",
    negatives: " Negative",
    wastedPositives: " verschwendete Positive",
    potionNegativesWarning:
      "Dieser Trank hat negative Effekte, die dich treffen. Tausche ein Reagenz aus, um sie zu entfernen, oder nimm Schlangenblut, um sie zu verkürzen.",
    poisonPositivesWarning:
      "Dieses Gift hat positive Effekte, die dein Ziel treffen. Tausche ein Reagenz aus, um sie zu entfernen.",
    effectReference: "Effektübersicht",
    clickEffectToSearch:
      "Klicke auf einen Effekt, um nach Rezepten zu suchen, die ihn erzeugen.",
  },

  enchanting: {
    pageTitle: "Verzaubern",
    intro:
      "Baue eine Glyphe von Grund auf, oder wähle die <bold>gewünschte Glyphe</bold> und die benötigten Runen leuchten auf. Die Machtrune bestimmt die Stufe der Glyphe und ob sie <bold2>additiv</bold2> oder <bold2>subtraktiv</bold2> ist; die Essenz bestimmt den Effekt; der Aspekt bestimmt die Qualität.",
    iWantToMake: "Ich möchte herstellen…",
    anyGlyph: "— beliebige Glyphe (manuell erstellen) —",
    glyphsGroup: "{{itemType}}-Glyphen",
    clearTarget: "Ziel zurücksetzen",
    targetHint:
      "Verwende die Essenzrune <bold>{{essence}}</bold> ({{translation}}) mit einer beliebigen <bold>{{potencyType}}</bold>-Machtrune für die gewünschte Stufe (unten hervorgehoben). Füge eine Aspektrune für die Qualität hinzu.",
    weapon: "Waffe",
    armor: "Rüstung",
    jewelry: "Schmuck",
    additive: "Additiv",
    subtractive: "Subtraktiv",
    needed: "benötigt",
    potencyRune: "Machtrune",
    essenceRune: "Essenzrune",
    aspectRune: "Aspektrune",
    resultingGlyph: "Ergebnisglyphe",
    pickHighlightedPotency:
      "Wähle eine hervorgehobene Machtrune, um die Glyphe fertigzustellen.",
    chooseTwoRunes:
      "Wähle eine Macht- und eine Essenzrune, um die Glyphe zu sehen.",
    glyph: "{{itemType}}-Glyphe",
    level: "Stufe",
    quality: "Qualität",
    pickAnAspectRune: "wähle eine Aspektrune",
    runes: "Runen",
    essenceRuneReference: "Essenzrunen-Übersicht",
    clickGlyphToTarget:
      "Klicke auf eine Glyphe, um sie oben als Ziel zu setzen.",
    essence: "Essenz",
    translation: "Übersetzung",
    additivePotencyCol: "+ Additive Machtrune",
    subtractivePotencyCol: "+ Subtraktive Machtrune",
  },

  musicBoxes: {
    pageTitle: "Spieluhren",
    introTracked:
      "Alle aktuell erhältlichen Einrichtungsgegenstände „<bold>Spieluhr</bold>“. Hake sie ab, sobald du sie besitzt. Der Fortschritt wird getrennt nach Konto und Server verfolgt und auf diesem Gerät gespeichert.",
    introUntracked:
      "Alle aktuell erhältlichen Einrichtungsgegenstände „<bold>Spieluhr</bold>“. Hake sie ab, sobald du sie besitzt. Der Fortschritt wird auf diesem Gerät gespeichert. Installiere WhatShouldIDoDataCollector und melde dich mit einem Charakter an, um ihn getrennt nach Konto und Server zu verfolgen.",
    collected: "{{count}} / {{total}} gesammelt",
    filterPlaceholder: "Nach Name, Quelle oder Beschreibung filtern…",
    all: "Alle",
    missing: "Fehlend",
    collectedFilter: "Gesammelt",
    filterByCollected: "Nach Sammelstatus filtern",
    gotIt: "Gesammelt",
    name: "Name",
    source: "Quelle",
    cost: "Kosten",
    noMatches: "Keine Spieluhr entspricht „{{query}}“.",
  },

  achievements: {
    pageTitle: "Erfolge",
    introTracked:
      "Die eigenen Medaillen von What Should I Do, die du durch deinen Fortschritt in der App verdienst. Getrennt nach Konto und Server verfolgt und auf diesem Gerät gespeichert.",
    introUntracked:
      "Die eigenen Medaillen von What Should I Do, die du durch deinen Fortschritt in der App verdienst. Auf diesem Gerät gespeichert.",
    noneVisible:
      "Jeder Erfolg ist an eine Funktion gebunden, die du in den Einstellungen deaktiviert hast. Aktiviere Spieluhren, Allianzrang oder Vermögensübersicht erneut, um hier deinen Fortschritt zu sehen.",
    currentMedal: "Aktuelle Medaille: <bold>{{name}}</bold>",
    currentClass: "Aktuelle Klasse: <bold>{{name}}</bold>",
    medalAltEarned: "{{tier}}-Medaille, verdient",
    medalAltLocked: "{{tier}}-Medaille, gesperrt",
    classAltEarned: "{{tier}}-Klasse, erreicht",
    classAltLocked: "{{tier}}-Klasse, gesperrt",
    musicBox: {
      title: "Spieluhren-Sammlung",
      description:
        "Sammle Spieluhren-Einrichtungsgegenstände, verfolgt auf der Seite Spieluhren.",
      progress: "{{count}} / {{total}} gesammelt",
      notStarted:
        "Sammle deine erste Spieluhr, um die Medaille {{tier}} zu verdienen.",
      tiers: {
        tin: "Besitzer",
        bronze: "Sammler",
        silver: "Kurator",
        gold: "Maestro",
      },
    },
    allianceRank: {
      title: "Veteranen des Allianzkriegs",
      description:
        "Bringe Charaktere auf Allianzrang 50, verfolgt auf der Seite Allianzrang.",
      progress: "{{count}} auf Rang 50",
      notStarted:
        "Bringe einen Charakter auf Allianzrang 50, um die Medaille {{tier}} zu verdienen.",
      tiers: {
        tin: "Veteran",
        bronze: "Champion",
        silver: "Kriegsherr",
        gold: "Großmarschall",
        platinum: "Großherrscher",
      },
    },
    wealth: {
      title: "Vermögen",
      description:
        "Steigere jede Währung - Gold, Allianzpunkte, Tel'Var-Steine und Schriebscheine - die gemeinsame Bank plus alles, was jeder Charakter bei sich trägt.",
      amountsSummary:
        "{{gold}} Gold · {{ap}} AP · {{telVar}} Tel'Var · {{writ}} Schrieb.",
      notStarted: "Erreiche {{gold}} Gold, um die Klasse {{tier}} zu erhalten.",
      tiers: {
        peasant: "Bauer",
        commoner: "Bürger",
        merchant: "Kaufmann",
        noble: "Adliger",
        baron: "Baron",
        magnate: "Magnat",
      },
    },
  },

  settings: {
    pageTitle: "Einstellungen",
    jumpToSection: "Zu einem Einstellungsbereich springen",
    dataFolderNav: "ESO-Datenordner",
    featuresNav: "Funktionen",
    addonsNav: "Addons",
    languageNav: "Sprache",
    themeNav: "Design",
    aboutNav: "Über",
    dataFolderTitle: "ESO-Datenordner",
    dataFolderBody:
      "Diese App liest deine ESO-SavedVariables aus deinem Dokumente-Ordner. Falls Windows/OneDrive Dokumente an einen anderen Ort umgeleitet hat, gib hier den richtigen Ordner an.",
    browse: "Durchsuchen…",
    resetToDefault: "Auf Standard zurücksetzen",
    noAccountsFound:
      "In diesem Ordner wurden keine Konten gefunden - stelle sicher, dass er einen Ordner „Elder Scrolls Online“ mit deinen Addon-Daten enthält.",
    foundAccounts_one: "{{count}} Konto gefunden,",
    foundAccounts_other: "{{count}} Konten gefunden,",
    foundCharacters_one: "{{count}} Charakter.",
    foundCharacters_other: "{{count}} Charaktere.",
    couldntReadFolder: "Dieser Ordner konnte nicht gelesen werden: {{message}}",
    featuresTitle: "Funktionen",
    featuresBody:
      "Deaktiviere alles, was du nicht nutzt, um die Seitenleiste aufzuräumen. Dies blendet nur die Seite aus - deine Daten bleiben unberührt, und du kannst sie jederzeit wieder aktivieren.",
    addonsTitle: "Addons",
    addonsBody:
      "Diese App liest Daten, die ESO-Addons auf die Festplatte schreiben. Der Data Collector wird mit dieser App mitgeliefert - installiere ihn unten. Jedes andere Addon ist ein separater Download von <esoui>ESOUI</esoui> (oder Minion). Aktiviere sie im Spiel und melde dich dann einmal mit jedem Charakter an, während sie aktiv sind, damit sie Daten schreiben können.",
    required: "Erforderlich",
    optional: "Optional",
    checking: "Wird geprüft…",
    notInstalledShort: "nicht installiert",
    installedShort: "✓ v{{version}} installiert",
    updateAvailableShort: "v{{installed}} installiert · v{{bundled}} verfügbar",
    outdatedShort: "v{{version}} · zu alt",
    addonInstall: "Installieren",
    addonUpdate: "Aktualisieren",
    addonInstalling: "Wird installiert…",
    addonInstallFailed:
      "Das Addon konnte nicht installiert werden: {{message}}",
    addonNoGameFolder:
      "Es wurde noch kein ESO-Ordner gefunden. Prüfe den Datenordner oben oder starte das Spiel einmal, damit es seine Ordner anlegt.",
    addonBundleMissing: "Diese Version der App enthält das Addon nicht.",
    addonRestartNote:
      "Starte ESO neu (oder gib im Spiel /reloadui ein), damit das Addon geladen wird, und melde dich dann einmal mit jedem Charakter an.",
    addonNoDataNote:
      "Installiert, hat aber noch nichts aufgezeichnet. Aktiviere es im Addon-Menü des Spiels und melde dich einmal mit jedem Charakter an.",
    libMissingNote:
      "Der Data Collector wird ohne diese Bibliothek nicht geladen. Sie ist ein separater Download - hol sie dir über den Link oben von ESOUI.",
    libOutdatedNote:
      "Diese Version ist älter, als der Data Collector benötigt. Aktualisiere sie über den Link oben von ESOUI.",
    languageTitle: "Sprache",
    languageBody:
      "Ändert, in welcher Sprache der Text dieser App angezeigt wird. Die eigenen Spieldaten von ESO (Dungeon-Namen, Reagenzien usw.) bleiben immer auf Englisch.",
    themeTitle: "Design",
    themeSystemLabel: "System",
    themeSystemDesc: "Folgt der Hell/Dunkel-Einstellung deines Betriebssystems",
    themeDarkLabel: "Dunkel",
    themeDarkDesc: "Der Standard - Orange & Türkis",
    themeLightLabel: "Hell",
    themeLightDesc: "Gleiche Akzente, heller Hintergrund",
    themeEmberLabel: "Glut",
    themeEmberDesc: "Warm, kontrastreich und dunkel",
    themeFrostLabel: "Frost",
    themeFrostDesc: "Kühles blaues dunkles Design",
    aboutTitle: "Über",
    version: "Version",
    build: "Build",
    checkForUpdates: "Nach Updates suchen",
    restartAndInstall: "Neu starten & installieren",
    updateChecking: "Suche nach Updates…",
    updateAvailable: "Update v{{version}} gefunden - wird heruntergeladen…",
    updateNotAvailable: "Du bist auf dem neuesten Stand.",
    updateDownloading: "Update wird heruntergeladen… {{percent}}%",
    updateDownloaded:
      "Version {{version}} heruntergeladen - zum Installieren neu starten.",
    madeBy:
      "Erstellt von Illyriat. Wenn dir diese App nützlich ist, kannst du <support>das Projekt unterstützen</support>.",
    features: {
      welcomeBanner: {
        label: "Willkommensbanner",
        description:
          "Das Banner „Willkommen, <account>!“ (und die Championpunkte) oben auf der Startseite.",
      },
      pledges: {
        label: "Heutige Gelöbnisse",
        description:
          "Die heutigen Gelöbnis-Dungeons der Unerschrockenen und Empfehlungen auf der Startseite.",
      },
      upcomingPledges: {
        label: "Vorschau kommender Gelöbnisse",
        description:
          "Die 5-Tage-Vorschau kommender Gelöbnisse unter Heutige Gelöbnisse.",
      },
      ridingTraining: {
        label: "Reittraining",
        description: "Das Reittraining-Board auf der Startseite.",
      },
      dungeonChecklist: {
        label: "Dungeon-Checkliste",
        description:
          "Die vollständige Dungeon-Abschluss-Checkliste pro Charakter, einschließlich der Solo-Dungeons und Arenen, die einen Fertigkeitspunkt gewähren.",
      },
      allianceRank: {
        label: "Allianzrang",
        description:
          "Die Seite Allianzrang und ihre Medaille „Veteranen des Allianzkriegs“ auf der Seite Erfolge.",
      },
      campaignTiers: {
        label: "Kampagnenstufen",
        description: "Die Seite Kampagnenstufen: Belohnungsstufe und Fortschritt jedes Charakters in seiner Heimatkampagne im Allianzkrieg.",
      },
      antiquities: {
        label: "Antiquitäten",
        description: "Die Seite Al-esh Ascension Coin: welche Gebietsschätze noch ausgegraben werden müssen, bevor die Spur zur Münze freigeschaltet wird.",
      },
      alchemy: {
        label: "Alchemie",
        description: "Die Alchemie-Rechner-Seite.",
      },
      enchanting: {
        label: "Verzaubern",
        description: "Die Rechner-Seite zum Verzaubern.",
      },
      musicBoxes: {
        label: "Spieluhren",
        description:
          "Die Spieluhren-Sammel-Checkliste und ihre Medaille „Spieluhren-Sammlung“ auf der Seite Erfolge.",
      },
      wealthTracker: {
        label: "Vermögensübersicht",
        description:
          "Das Board Gold / Allianzpunkte / Tel'Var-Steine / Schriebscheine auf der Startseite und seine Medaille „Vermögen“ auf der Seite Erfolge.",
      },
      achievements: {
        label: "Erfolge",
        description:
          "Die eigene Erfolge-Seite der App: Spieluhren-Sammelmedaillen, Veteranen des Allianzkriegs (Charaktere auf Allianzrang 50) und Vermögensklassen (Gold / Allianzpunkte / Tel'Var-Steine / Schriebscheine).",
      },
      languageSupport: {
        label: "Sprache",
        description:
          "Der Sprachwähler in den Einstellungen, um die Anzeigesprache der App zu ändern.",
      },
    },
    addonsList: {
      dataCollector: {
        name: "What Should I Do - Data Collector",
        description:
          "Ein eigens entwickeltes Begleit-Addon, das Name und Server jedes Charakters aufzeichnet, welche Dungeon-Quests jeder Charakter abgeschlossen hat (treibt die täglichen Empfehlungen für die Gelöbnisse der Unerschrockenen und die Dungeon-Checkliste an - dies ist die Kernfunktion von WhatShouldIDo), die Abklingzeit des Reittrainings sowie die Kapazitäts-, Ausdauer- und Geschwindigkeitsstufen jedes Charakters (treibt das Reittraining-Board auf der Startseite an), den Allianzkriegsrang und den Allianzpunkte-Fortschritt jedes Charakters (treibt die Seite Allianzrang an), die Championpunkte jedes Kontos pro Realm (angezeigt auf dem Banner der Startseite) sowie Gold / Allianzpunkte / Tel'Var-Steine / Schriebscheine - sowohl den von jedem Charakter getragenen Betrag als auch das gemeinsame kontoübergreifende Bankguthaben pro Realm (treibt die Vermögensübersicht auf der Startseite an). Dies ist das einzige Addon, das WhatShouldIDo benötigt - ohne es hat die App überhaupt keine Daten.",
      },
      libUndauntedPledges: {
        name: "LibUndauntedPledges",
        description:
          "Eine kleine, weit verbreitete Bibliothek eines Drittanbieters (nicht Teil dieser App), mit der der Data Collector die heutige und die kommende Rotation der Gelöbnisse der Unerschrockenen berechnet. ESO lädt den Data Collector nur, wenn diese Bibliothek ebenfalls installiert ist.",
      },
    },
  },

  updateBanner: {
    readyToInstall: "Version {{version}} ist bereit zur Installation.",
    restartAndInstall: "Neu starten & installieren",
    dismiss: "Verwerfen",
  },
};
