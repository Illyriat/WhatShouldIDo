# What Should I Do

![Version](https://img.shields.io/badge/version-v0.4.0-blue)  [![License: All Rights Reserved](https://img.shields.io/badge/license-All--Rights--Reserved-red)](./LICENSE)  ![Usage: No Redistribution](https://img.shields.io/badge/Usage-No%20Redistribution-red)  ![Built with Electron](https://img.shields.io/badge/Built%20with-Electron-9feaf9)  [![Downloads](https://img.shields.io/github/downloads/Illyriat/WhatShouldIDo/total)](https://github.com/Illyriat/WhatShouldIDo/releases/latest)

### A desktop companion that tells you what to do today across every character on every account, for every server.

[![Download for Windows](https://img.shields.io/badge/Download-Windows-0078D6?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/Illyriat/WhatShouldIDo/releases/latest/download/WhatShouldIDo-Setup.exe)
[![Download for macOS](https://img.shields.io/badge/Download-macOS%20(Apple%20Silicon)-000000?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/Illyriat/WhatShouldIDo/releases/latest/download/WhatShouldIDo-arm64.dmg)
[![Download for Linux](https://img.shields.io/badge/Download-Linux%20(AppImage)-FCC624?style=for-the-badge&logo=linux&logoColor=black)](https://github.com/Illyriat/WhatShouldIDo/releases/latest/download/WhatShouldIDo.AppImage)

These always grab the newest release directly - no need to dig through the [Releases page](https://github.com/Illyriat/WhatShouldIDo/releases) (see [CHANGELOG.md](./CHANGELOG.md) for what's in each version). None of these builds are code-signed yet, so expect a "Windows protected your PC" (click **More info → Run anyway**) or macOS Gatekeeper warning (right-click the app → **Open**) on first launch - that's expected, not a sign anything's broken. The macOS build is Apple Silicon (M-series) only for now; there's no Intel Mac build yet. Prefer a `.deb`? Grab it from the [latest release](https://github.com/Illyriat/WhatShouldIDo/releases/latest) instead.

    * For this app to work the required addons need to be installed in ESO (see below). The Data Collector comes with this app - install it from Settings -> Addons - but LibUndauntedPledges is a separate download.
        ** Restart ESO (or type /reloadui) after installing, then log into each character at least once with them active so they have data to read.
        ** ESO only writes SavedVariables to disk on logout or /reloadui - do one of those before checking the app for the latest state.

Something not showing up, or not sure why? Check the **[Troubleshooting wiki page](https://github.com/Illyriat/WhatShouldIDo/wiki/Troubleshooting)** before opening an issue - it covers the common causes (missing data, addon setup, OneDrive-redirected Documents, update checks, etc.).

This app reads directly from your local ESO SavedVariables files - no manual entry, no separate account linking. It finds every account and character on your PC automatically from the standard `Documents\Elder Scrolls Online` location - and if Windows/OneDrive has redirected your Documents folder elsewhere, Settings lets you point it at the right one.

## Features

### Home
Today's three Undaunted Pledges, resolved against real dungeon names (with a note if one can't yet be mapped), plus a 5-day upcoming-pledges preview - computed by the Data Collector addon itself (via LibUndauntedPledges), not scraped from a website, and scoped per realm since NA and EU can differ on the same calendar day. Shows which of your characters still need to run each pledge dungeon - per-character quest completion, not achievement-based, so it's accurate per character rather than per account - and which are ready for their daily riding (Capacity/Stamina/Speed) training. A welcome banner names the selected account, with that realm's total Champion Points underneath (Champion Points are earned per account *per megaserver*, so it's tied to the Server switcher, not the account as a whole). A Wealth Tracker board sits next to Today's Pledges showing that realm's total Gold, Alliance Points, Tel Var Stones and Writ Vouchers - the shared account-wide bank plus every character's carried amount - with a collapsible breakdown of the bank total and a per-character table underneath.

<details>
<summary>Screenshot</summary>

![Home Page](./img/home.png)

</details>

### Dungeon Check List
A per-character checklist of every one-time dungeon quest that grants a skill point. It's a sidebar dropdown with four sub-pages, so no single page turns into an endless scroll:

- **Base Game** and **DLC** - every Undaunted Pledge dungeon's quest.
- **Solo Dungeons** - the Update 51 solo versions of Moon Hunter Keep and March of Sacrifices. Their quests are separate from the group versions', so each character can earn both skill points.
- **Arenas** - Maelstrom Arena (normal or veteran) and the Infinite Archive, the arenas that grant a skill point.

Everything is tracked per character from quest completion, not achievements, so it stays accurate even where ESO's achievement is account-wide (as Maelstrom Arena's is).

<details>
<summary>Screenshots</summary>

![Dungeon Check List - Base Game](./img/dungeon-checklist.png)

![Dungeon Check List - Solo Dungeons](./img/dungeon-solo.png)

![Dungeon Check List - Arenas](./img/dungeon-arenas.png)

</details>

### PvP
A sidebar dropdown with two pages.

#### Alliance Rank
Each character's current Alliance War rank as a circular progress ring toward Rank 50, plus exact Alliance Points remaining.

<details>
<summary>Screenshot</summary>

![Alliance Rank](./img/alliance-rank.png)

</details>

#### Campaign Tiers
A table of each character's home Alliance War campaign, reward tier, and progress toward the next tier, straight from the game. Once a campaign's end time passes, that character's row says the campaign has ended (without anyone needing to log in) until the character logs in again and picks up the new campaign.

<details>
<summary>Screenshot</summary>

![Campaign Tiers](./img/campaign-tiers.png)

</details>

### Antiquities
#### Al-esh Ascension Coin
What's left to do for the Al-esh Ascension Coin achievement: the green, blue and purple treasure in all 44 zones, which ones are ready to scry now, and where to get the coin's lead once they're done. Progress is per account and server, since antiquities are shared by all your characters. One excavation of each treasure is enough - codex entries aren't needed. Once you excavate the coin, the achievement box turns green and a notification appears in the app.

### Alchemy
Pick a solvent and 2-3 reagents and see exactly which effects the mix produces (and which land on the wrong side) - or work backwards, pick the effects you want and it lists the reagent combinations that make them, best (cleanest) first. Full reagent/effect data with official in-game icons bundled offline, current for Update 51's alchemy rework (38 reagents, 34 effects, including the new Increase Power, Critical, Force, Mending, Vexation, Damage Shield and Heal Absorption).

<details>
<summary>Screenshot</summary>

![Alchemy](./img/alchemy.png)

</details>

### Enchanting
Pick Potency + Essence + Aspect runes and see the exact glyph produced - item type, effect, level and quality - or pick the glyph you want and the runes you need light up. Full essence-rune reference table, again with bundled official icons.

<details>
<summary>Screenshot</summary>

![Enchanting](./img/enchanting.png)

</details>

### Music Boxes
Under Collections: every currently-obtainable Music Box furnishing with its cost and source, tick off what you own. Tracked separately per account and server, and saved locally so it's there next time you open the app.

<details>
<summary>Screenshot</summary>

![Music Boxes](./img/music-boxes.png)

</details>

### Achievements
This app's own medals, separate from anything ESO tracks - not gated behind an addon, just progress you've already made elsewhere in the app. Music Box Collection awards Tin/Bronze/Silver/Gold - Owner (1 collected), Collector (5), Curator (half), Maestro (all of them). Alliance War Veterans awards Tin/Bronze/Silver/Gold/Platinum for how many characters you've gotten to Alliance Rank 50 - Veteran (1), Champion (3), Warlord (6), Grand Marshal (10), and Grand Overlord (20, the maximum characters allowed per account per megaserver). Wealth ranks you Peasant through Magnate, but only once *every* currency clears that class's bar - Gold, Alliance Points, Tel Var Stones and Writ Vouchers (bank plus every character carrying them) all have to catch up, so a gold pile alone won't carry you past whichever currency you've neglected. Magnate is deliberately brutal (5 billion Gold, 250M AP, 1.5M Tel Var, 15,000 Writ Vouchers, all at once) - a reward for players who grind every currency, not just one, since a meaningful share of the playerbase already sits on billions of Gold alone. Each achievement is tied to the feature it tracks progress from (Music Boxes, Alliance Rank, Wealth Tracker) and disappears from this page if you've turned that feature off in Settings.

<details>
<summary>Screenshot</summary>

![Achievements](./img/achievements.png)

</details>

### Language
Settings -> Language switches what this app's own text (labels, buttons, headings, descriptions) is shown in - currently English, French, German, Spanish, Polish and Russian. It's per-device, applies instantly, and persists across restarts. ESO's own game data - dungeon names, alchemy reagents/effects, enchanting runes, music box names/descriptions - always stays in English, regardless of the app's language, since there's no official ESO terminology to match for most of the languages planned after French.

### Everywhere else
Every page above has an Account and Server switcher, so multi-account and NA/EU players only see the characters relevant to what they've selected. Related pages are grouped into sidebar dropdowns (Dungeon Check List, PvP, Crafting, Collections) that open when you're on one of their pages, and the sidebar can be collapsed down to icons when you don't need it. Settings (bottom-left) covers: a folder picker for your ESO data (with live feedback on how many accounts/characters it found, in case Documents isn't where the app expects), a Features checklist for hiding pages you don't personally use, a language picker, and five themes - System, Dark, Light, Ember and Frost - which apply everywhere and are remembered next time you open the app.

## Required Addons

Install and enable both, then log into each character once with them active. The Data Collector ships inside this app, so there's nothing to download for it - open **Settings -> Addons** and click **Install**. LibUndauntedPledges is a third-party library and has to be downloaded from ESOUI yourself; Settings shows whether it's detected and links to it.

| Addon | Used for |
|---|---|
| What Should I Do - Data Collector (bundled with this app) | Character names and server (NA/EU), per-character dungeon quest completion (Pledges + Dungeon Check List), solo dungeon and arena skill point quests, each character's home campaign reward tier, today's + upcoming Undaunted Pledge rotation, riding training status, Alliance Rank / Alliance Points progress, account Champion Points, and Gold / Alliance Points / Tel Var Stones / Writ Vouchers (per-character carried plus the account-wide bank). This is the app's own companion addon. |
| [LibUndauntedPledges](https://www.esoui.com/downloads/info3946-LibUndauntedPledges.html) | A small, widely-used library the Data Collector addon depends on to compute the Undaunted Pledge rotation locally (a deterministic, client-visible formula), instead of this app scraping a website for it. |

### How the bundled Data Collector is installed and kept up to date

The installer carries a copy of the Data Collector (`resources/addons/WhatShouldIDoDataCollector/` inside the installed app). `src/main/eso/addonInstaller.ts` copies it into `Documents\Elder Scrolls Online\<profile>\AddOns\` for every game profile it finds (`live`, `liveeu`, `pts`, ...):

- **Settings -> Addons -> Install** puts it in every profile that doesn't have it. That click is the only way it's ever added to a profile - the app never installs it silently.
- **On every launch** the app updates a profile that already has the addon to the bundled version, so an app update also updates the addon. It never downgrades - an install that's the same version or newer (e.g. a newer build from GitHub) is left alone - and it only ever touches its own `WhatShouldIDoDataCollector` folder.
- ESO only loads addons at startup, so a fresh install or update takes effect after restarting the game or typing `/reloadui`.
- **LibUndauntedPledges is never bundled or installed** - it's someone else's addon. The app only detects it (`AddOns\LibUndauntedPledges`, `AddOnVersion` >= 102020, matching the Data Collector's `## DependsOn`) and links to ESOUI when it's missing or too old.

An addon change only reaches app users through an app release, since the addon travels inside the installer - see "Releasing a new addon version" below.

## Running it

The Data Collector addon is bundled from a **private git submodule** (`vendor/WhatShouldIDoDataCollector`, see `.gitmodules`), so clone with submodules:

```
git clone --recurse-submodules https://github.com/Illyriat/WhatShouldIDo.git
npm install
npm run dev
```

If you already cloned without `--recurse-submodules`, run `git submodule update --init`. You need read access to the addon repo for that; without it the app still runs, but Settings reports the addon as missing from the build and `npm run build:*` refuses to run (`npm run check:addon`).

Heads-up when running `npm run dev` against your own ESO install: on launch the app updates an *already-installed* Data Collector in your real `Documents\Elder Scrolls Online` folders if it's older than the bundled one, replacing that folder's contents. It leaves an equal or newer version alone.

## Tests

```
npm run typecheck
npm test
```

Unit/integration tests cover the app's actual data logic - pledge zoneId matching, the Lua SavedVariables parser (including its Unicode round-trip), and the WhatShouldIDoDataCollector extractors and their multi-realm-bucket merging (the trickiest, least-obvious part of this app, per `accountBuilder.test.ts`'s fixture-based end-to-end case) - plus the Alchemy/Enchanting calculators. No UI/renderer tests yet. CI (`.github/workflows/ci.yml`) runs both on every push and PR.

## Feature flags

`src/shared/featureFlags.ts` has a `FEATURE_FLAGS` object with one boolean per major feature (the welcome banner, pledges, riding training, the dungeon checklist, alliance rank, alchemy, enchanting, music boxes, the wealth tracker, achievements, and the upcoming-pledges preview). Flip one to `false` and rebuild to ship a release without that feature - the sidebar entry, page, any associated background fetch, and its "Required"/"Optional" addon row in Settings all disappear. There's no in-app UI for this; it's a source edit for the developer only, meant to be reverted before the next normal build.

`languageSupport` is the one exception: instead of a boolean, its value is an array of `{ code, enabled }` entries, one per language, so a specific language (e.g. French, while still being translated) can be pulled from a release without disabling language support altogether. `isFeatureFlagOn()` normalizes both shapes to a single boolean everywhere a flag's on/off state is checked, so the rest of the app doesn't need to know the difference.

Separately, users can turn off any feature the developer *did* ship, from Settings -> Features - a "declutter" checklist for hiding pages they don't personally use (e.g. no interest in Alliance Rank). This is per-user and persisted to `settings.json` (not `FEATURE_FLAGS`, and not `localStorage` - Electron's `file://`-loaded renderer doesn't reliably persist `localStorage` across app restarts, so this and `documentsPathOverride` both go through the main-process settings store instead). A feature the developer disabled never appears in this list at all; the user toggle can only narrow what's already shipped, never widen it.

## Building for a release

Installers are built for Windows (NSIS), macOS (dmg + zip) and Linux (AppImage + deb) from `electron-builder.yml`. Building an installer for a given OS has to actually run on that OS (a macOS `.dmg` needs `hdiutil`, a `.deb` needs `dpkg`/`fakeroot` - neither exists on Windows), so cross-platform releases go through CI rather than one machine building all three:

```
npm run typecheck
npm run build:win     # or build:mac / build:linux, run on that OS
```

`npm run build:win` (etc.) produces an installer under `dist/`. If you just want the unpacked app folder to poke at without building an installer, use `npm run build:unpack` instead - output lands in `dist/win-unpacked/` (or `mac`/`linux-unpacked`).

### Shipping a release (all three platforms)

`.github/workflows/release.yml` builds Windows, macOS and Linux in parallel and publishes all of them to the same [GitHub Release](https://github.com/Illyriat/WhatShouldIDo/releases), so everyone already running the app gets offered the update automatically (the app checks silently on launch, and there's a "Check for Updates" button in Settings too).

> **The release version comes from `package.json`, not from the git tag.** electron-builder reads `version` in `package.json` and publishes to a release named `v<that version>`. The tag name is only what triggers the workflow. If the tagged commit still has the old `version`, CI happily rebuilds the *old* version and re-uploads its assets over the existing release - the workflow goes green, but no new release appears and nobody gets an update. So the version bump **must be committed on the commit you tag.**

1. Bump `version` in `package.json` (e.g. `0.1.1` -> `0.1.2`), and bump the `version-v0.1.1-blue` badge at the top of this README to match. In `CHANGELOG.md`, rename `[Unreleased]` to `[0.1.2] - <date>` (moving its notes under that heading) and add a fresh empty `[Unreleased]` above it, then fix up the compare-link footer at the bottom of the file.
2. Commit that change and push it to `main`:
   ```
   git add package.json README.md CHANGELOG.md
   git commit -m "Bump version to 0.1.2"
   git push
   ```
3. Tag that same commit and push the tag:
   ```
   git tag v0.1.2
   git push origin v0.1.2
   ```
4. The workflow picks up the tag push and does the rest (test job, then the 3-OS build matrix - roughly 4 minutes). Watch it in the repo's **Actions** tab.
5. Confirm afterwards: a `v0.1.2` entry on the [Releases page](https://github.com/Illyriat/WhatShouldIDo/releases) marked **Latest**, carrying the installers plus `latest.yml` / `latest-mac.yml` / `latest-linux.yml` (those `.yml` files are what auto-update reads). If instead the assets landed back on the previous release, step 1 wasn't committed on the tagged commit - see "Fixing a botched tag" below.

**How soon users get it:** once the release is live, the app only checks for updates *at startup* (`src/main/index.ts` calls `checkForUpdates()` once on launch - there's no periodic poll). So a running user gets the update the next time they open the app: it downloads in the background (`autoDownload` is on) and they're prompted to restart. The "Check for Updates" button in Settings forces the check immediately.

#### Releasing a new addon version

The addon is developed in its own repo; this app just pins a commit of it. To ship an addon change:

1. Test it in-game, then commit and push it in the addon repo (the pin must point at a commit that's on GitHub, or CI can't fetch it). Once it's merged to the addon's `main`, wait for its CI to finish - it commits a README badge bump - then pull and tag that latest commit (`git tag v1.7.0 && git push origin v1.7.0`). The tag push runs the addon's tests again, and makes the pin easy to read.
2. Move the pin, and commit it here:
   ```
   git -C vendor/WhatShouldIDoDataCollector fetch --tags
   git -C vendor/WhatShouldIDoDataCollector checkout v1.7.0    # or a commit hash
   git add vendor/WhatShouldIDoDataCollector
   git commit -m "Bundle Data Collector v1.7.0"
   ```
3. Cut an app release as above. Users get the new addon when they update the app and relaunch it - the app doesn't pick up an addon change on its own.

The addon repo is private, so the release workflow authenticates with an `ADDON_REPO_TOKEN` repository secret: a fine-grained personal access token with **read-only Contents** access to just that repo (GitHub -> Settings -> Developer settings -> Fine-grained tokens, then add it under this repo's Settings -> Secrets and variables -> Actions). It expires, so if the release build fails at the checkout step with an auth error, renew the token. The build also runs `npm run check:addon`, which fails loudly instead of shipping an installer with no addon inside.

#### Fixing a botched tag

If you pushed a tag whose commit still had the old `version` (CI went green but no new release):

```
git add package.json && git commit -m "Bump version to 0.1.2" && git push
git tag -d v0.1.2                    # delete the local tag
git push origin :refs/tags/v0.1.2   # delete the remote tag
git tag v0.1.2                       # re-tag the new commit
git push origin v0.1.2               # re-trigger the workflow
```

Then, on the previous release, delete any `latest*.yml` / `.blockmap` assets that got re-uploaded with newer timestamps so it stays consistent (the fresh run overwrites its own copies anyway).

#### Publishing from your own machine

To build+publish locally instead (only reaches whichever platform you're running on), set a `GH_TOKEN` environment variable to a GitHub personal access token with `repo` access and run `npm run publish`. The same `package.json` version rule applies.

**Note:** none of these builds are code-signed. Windows installers will show a SmartScreen "unrecognized app" warning, and unsigned macOS builds are blocked by Gatekeeper (right-click -> Open works around it) until this is set up with an Apple Developer account (for notarization) and a Windows code-signing certificate.

## License

All rights reserved - see [LICENSE](./LICENSE) for the full terms. Redistribution, reuploading, or rehosting this software anywhere other than the official [Releases page](https://github.com/Illyriat/WhatShouldIDo/releases) is not permitted.

#
> This Add-on is not created by, affiliated with or sponsored by ZeniMax Media Inc. or its affiliates.
> The Elder Scrolls® and related logos are registered trademarks or trademarks of ZeniMax Media Inc. in the United States and/or other countries.
> All rights reserved.
