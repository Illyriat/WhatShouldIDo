import { dialog, ipcMain } from 'electron'
import { homedir } from 'os'
import { join } from 'path'
import type { AddonInstallStatus, AddonStatus, AppSettings } from '@shared/types'
import { IPC_CHANNELS } from '@shared/ipcChannels'
import { readPersistedSettings, writePersistedSettings } from '../settingsStore'
import { detectAddons } from '../eso/addonDetector'
import { getAddonInstallStatus, installDataCollector } from '../eso/addonInstaller'
import { bundledDataCollectorDir } from '../addonBundle'
import { restartAutoRefreshWatcher } from '../autoRefresh'
import {
  validateDisabledFeatures,
  validateDismissedNotices,
  validateDocumentsPathOverride,
  validateLanguage
} from './validation'

function defaultDocumentsPath(): string {
  return join(homedir(), 'Documents')
}

export async function getAppSettings(): Promise<AppSettings> {
  const stored = await readPersistedSettings()
  return {
    documentsPathOverride: stored.documentsPathOverride,
    defaultDocumentsPath: defaultDocumentsPath(),
    disabledFeatures: stored.disabledFeatures ?? [],
    dismissedNotices: stored.dismissedNotices ?? [],
    language: stored.language
  }
}

export async function getAddonStatus(): Promise<AddonStatus> {
  const stored = await readPersistedSettings()
  return detectAddons(stored.documentsPathOverride)
}

export async function getInstallStatus(): Promise<AddonInstallStatus> {
  const stored = await readPersistedSettings()
  return getAddonInstallStatus(bundledDataCollectorDir(), stored.documentsPathOverride)
}

// The Settings "Install"/"Update" button. Rejects (surfaced in the UI) if a folder can't
// be written, rather than reporting a success that didn't happen.
export async function installBundledDataCollector(): Promise<AddonInstallStatus> {
  const stored = await readPersistedSettings()
  await installDataCollector(bundledDataCollectorDir(), 'install', stored.documentsPathOverride)
  return getInstallStatus()
}

export async function setDocumentsPathOverride(path: string | null): Promise<AppSettings> {
  const stored = await readPersistedSettings()
  await writePersistedSettings({ ...stored, documentsPathOverride: path ?? undefined })
  restartAutoRefreshWatcher(path ?? undefined)
  return getAppSettings()
}

export async function setDisabledFeatures(flags: string[]): Promise<AppSettings> {
  const stored = await readPersistedSettings()
  await writePersistedSettings({ ...stored, disabledFeatures: flags })
  return getAppSettings()
}

export async function setDismissedNotices(ids: string[]): Promise<AppSettings> {
  const stored = await readPersistedSettings()
  await writePersistedSettings({ ...stored, dismissedNotices: ids })
  return getAppSettings()
}

export async function setLanguage(language: string): Promise<AppSettings> {
  const stored = await readPersistedSettings()
  await writePersistedSettings({ ...stored, language })
  return getAppSettings()
}

// Opens a native folder picker. Null if the user cancelled.
export async function pickDocumentsFolder(): Promise<string | null> {
  const result = await dialog.showOpenDialog({
    title: 'Select your Documents folder (containing "Elder Scrolls Online")',
    properties: ['openDirectory']
  })
  if (result.canceled || result.filePaths.length === 0) return null
  return result.filePaths[0]
}

export function registerSettingsIpcHandlers(): void {
  ipcMain.handle(IPC_CHANNELS.getAppSettings, () => getAppSettings())
  ipcMain.handle(IPC_CHANNELS.getAddonStatus, () => getAddonStatus())
  ipcMain.handle(IPC_CHANNELS.getAddonInstallStatus, () => getInstallStatus())
  ipcMain.handle(IPC_CHANNELS.installDataCollectorAddon, () => installBundledDataCollector())
  ipcMain.handle(IPC_CHANNELS.setDocumentsPathOverride, (_event, path: unknown) =>
    setDocumentsPathOverride(validateDocumentsPathOverride(path))
  )
  ipcMain.handle(IPC_CHANNELS.setDisabledFeatures, (_event, flags: unknown) =>
    setDisabledFeatures(validateDisabledFeatures(flags))
  )
  ipcMain.handle(IPC_CHANNELS.setDismissedNotices, (_event, ids: unknown) =>
    setDismissedNotices(validateDismissedNotices(ids))
  )
  ipcMain.handle(IPC_CHANNELS.setLanguage, (_event, language: unknown) => setLanguage(validateLanguage(language)))
  ipcMain.handle(IPC_CHANNELS.pickDocumentsFolder, () => pickDocumentsFolder())
}
