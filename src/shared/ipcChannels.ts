// IPC channel names, shared by the main handlers (src/main/ipc/*.ts) and the preload
// bridge (src/preload/index.ts) so the two sides can't drift.
export const IPC_CHANNELS = {
  getAccounts: 'get-accounts',
  getRecommendations: 'get-recommendations',
  getAppSettings: 'get-app-settings',
  getAddonStatus: 'get-addon-status',
  getAddonInstallStatus: 'get-addon-install-status',
  installDataCollectorAddon: 'install-data-collector-addon',
  setDocumentsPathOverride: 'set-documents-path-override',
  setDisabledFeatures: 'set-disabled-features',
  setLanguage: 'set-language',
  setDismissedNotices: 'set-dismissed-notices',
  pickDocumentsFolder: 'pick-documents-folder',
  checkForUpdates: 'check-for-updates',
  quitAndInstallUpdate: 'quit-and-install-update',
  // main -> renderer push, not invoke/handle
  updateStatus: 'update-status',
  // main -> renderer push: a watched SavedVariables file changed on disk
  savedVariablesChanged: 'saved-variables-changed'
} as const
