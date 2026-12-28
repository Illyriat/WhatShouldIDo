import { useEffect, useState } from 'react'

export interface DismissedNotices {
  // False until the saved list has loaded, so a closed notice doesn't flash up at startup.
  ready: boolean
  isDismissed: (id: string) => boolean
  dismiss: (id: string) => void
}

// Saved in settings.json rather than localStorage, for the reason given in
// useFeaturePreferences.
export function useDismissedNotices(): DismissedNotices {
  const [ids, setIds] = useState<string[] | null>(null)

  useEffect(() => {
    let cancelled = false
    window.api.getAppSettings().then((settings) => {
      if (!cancelled) setIds(settings.dismissedNotices)
    })
    return () => {
      cancelled = true
    }
  }, [])

  function dismiss(id: string): void {
    const next = [...new Set([...(ids ?? []), id])]
    setIds(next)
    window.api.setDismissedNotices(next)
  }

  return { ready: ids !== null, isDismissed: (id) => ids?.includes(id) ?? false, dismiss }
}
