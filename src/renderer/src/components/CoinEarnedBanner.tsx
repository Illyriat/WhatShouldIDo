import { useTranslation } from 'react-i18next'
import { getEarnedCoins, type EarnedCoin } from '@shared/ascensionCoin'
import type { AccountSelection } from '../hooks/useAccountSelection'
import { useDismissedNotices } from '../hooks/useDismissedNotices'

interface Props {
  accountSelection: AccountSelection
  onView: (coin: EarnedCoin) => void
}

// Shown on every page once the coin is excavated, until viewed or dismissed.
function CoinEarnedBanner({ accountSelection, onView }: Props): React.JSX.Element | null {
  const { t } = useTranslation()
  const notices = useDismissedNotices()
  const { state } = accountSelection

  if (!notices.ready || state.status !== 'ready') return null
  const coin = getEarnedCoins(state.accounts).find((c) => !notices.isDismissed(c.noticeId))
  if (!coin) return null

  return (
    <div className="update-banner coin-earned-banner" role="status">
      <span>
        🎉 {t('ascensionCoin.earnedNotice', { account: coin.accountName, server: coin.server })}
      </span>
      <div className="update-banner__actions">
        <button
          className="refresh-button"
          onClick={() => {
            notices.dismiss(coin.noticeId)
            onView(coin)
          }}
        >
          {t('ascensionCoin.earnedView')}
        </button>
        <button
          className="update-banner__dismiss"
          onClick={() => notices.dismiss(coin.noticeId)}
          title={t('updateBanner.dismiss')}
          aria-label={t('updateBanner.dismiss')}
        >
          ✕
        </button>
      </div>
    </div>
  )
}

export default CoinEarnedBanner
