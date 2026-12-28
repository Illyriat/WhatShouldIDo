import { useState } from 'react'
import { Trans, useTranslation } from 'react-i18next'
import { getCoinProgress, type TreasureStatus } from '@shared/ascensionCoin'
import AccountSwitcher from '../components/AccountSwitcher'
import ServerSwitcher from '../components/ServerSwitcher'
import type { AccountSelection } from '../hooks/useAccountSelection'

interface Props {
  accountSelection: AccountSelection
}

const STATUS_CLASS: Record<TreasureStatus, string> = {
  done: 'is-done',
  next: 'is-next',
  locked: 'muted',
  unknown: 'muted'
}

function AscensionCoinPage({ accountSelection }: Props): React.JSX.Element {
  const { t, i18n } = useTranslation()
  const [showAll, setShowAll] = useState(false)
  const {
    state,
    selectedAccount,
    setSelectedAccount,
    selectedServer,
    setSelectedServer,
    availableServers,
    selectedCharacters
  } = accountSelection

  if (state.status === 'loading') {
    return (
      <div className="page page--centered">
        <p>{t('common.loadingCharacters')}</p>
      </div>
    )
  }

  if (state.status === 'error') {
    return (
      <div className="page page--centered">
        <div className="empty-state">
          <h1>{t('ascensionCoin.couldntLoadTitle')}</h1>
          <p>{state.message}</p>
        </div>
      </div>
    )
  }

  if (state.accounts.length === 0) {
    return (
      <div className="page page--centered">
        <div className="empty-state">
          <h1>{t('common.noCharactersFoundTitle')}</h1>
          <p>
            <Trans i18nKey="common.noCharactersFoundBody" components={{ bold: <strong /> }} />
          </p>
        </div>
      </div>
    )
  }

  const account = state.accounts.find((a) => a.accountName === selectedAccount)
  const antiquities = selectedServer ? account?.antiquities[selectedServer] : undefined
  const progress = antiquities ? getCoinProgress(antiquities) : null
  const earned = progress?.stage === 'complete'
  const pct = progress ? Math.floor((progress.found / progress.total) * 100) : 0
  const visibleZones = progress?.zones.filter((zone) => showAll || !zone.complete) ?? []
  const scryers = selectedCharacters.filter((c) => c.canScryCoin).map((c) => c.charName)

  const statusLabel: Record<TreasureStatus, string> = {
    done: t('ascensionCoin.statusDone'),
    next: t('ascensionCoin.statusNext'),
    locked: t('ascensionCoin.statusLocked'),
    unknown: t('ascensionCoin.statusUnknown')
  }

  return (
    <div className="page page--wide">
      <h2 className="settings-title">{t('sidebar.ascensionCoin')}</h2>
      <div className="page__header">
        <div className="app__switchers">
          <AccountSwitcher accounts={state.accounts} selected={selectedAccount ?? ''} onChange={setSelectedAccount} />
          <ServerSwitcher servers={availableServers} selected={selectedServer ?? ''} onChange={setSelectedServer} />
        </div>
      </div>

      <p className="muted alchemy-intro">{t('ascensionCoin.intro')}</p>

      {!progress ? (
        <p className="muted">
          <Trans i18nKey="ascensionCoin.noDataYet" components={{ bold: <strong /> }} />
        </p>
      ) : (
        <>
          <section className={`board-section coin-achievement ${earned ? 'is-earned' : ''}`}>
            <div className="coin-achievement__icon" aria-hidden="true">
              {earned ? '🏆' : '🪙'}
            </div>
            <div className="coin-achievement__body">
              <div className="coin-achievement__head">
                <div>
                  <span className="coin-achievement__label">{t('ascensionCoin.achievement')}</span>
                  <h3 className="coin-achievement__name">{t('sidebar.ascensionCoin')}</h3>
                </div>
                <span className="coin-achievement__badge">
                  {earned ? t('ascensionCoin.earned') : t('ascensionCoin.inProgress')}
                </span>
              </div>
              <p>
                {!earned && <strong>{t('ascensionCoin.nextStep')}: </strong>}
                {progress.stage === 'treasures' &&
                  t('ascensionCoin.stepTreasures', { total: progress.total, left: progress.total - progress.found })}
                {progress.stage === 'examine' && t('ascensionCoin.stepExamine')}
                {progress.stage === 'scry' && t('ascensionCoin.stepScry')}
                {progress.stage === 'complete' && t('ascensionCoin.stepComplete')}
              </p>
              {!earned && (
                <p className="muted">
                  {scryers.length > 0
                    ? t('ascensionCoin.canScry', {
                        names: new Intl.ListFormat(i18n.language, { type: 'conjunction' }).format(scryers)
                      })
                    : t('ascensionCoin.nobodyCanScry')}
                </p>
              )}
            </div>
          </section>

          <section className="board-section">
            <div className="pledges-panel__title-row musicbox-head">
              <h3 className="settings-section-title">
                {t('ascensionCoin.treasuresFound', { found: progress.found, total: progress.total })}
              </h3>
              <div className="musicbox-progress" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
                <div className="musicbox-progress__fill" style={{ width: `${pct}%` }} />
              </div>
              <span className="muted">{pct}%</span>
            </div>

            {progress.unknown > 0 && (
              <p className="muted coin-note">{t('ascensionCoin.unknownNote', { unknown: progress.unknown })}</p>
            )}

            <div className="musicbox-toolbar">
              <div className="alchemy-mode-toggle" role="group" aria-label={t('ascensionCoin.filterZones')}>
                <button
                  className={`alchemy-mode-btn ${!showAll ? 'alchemy-mode-btn--active' : ''}`}
                  onClick={() => setShowAll(false)}
                >
                  {t('ascensionCoin.remaining')}
                </button>
                <button
                  className={`alchemy-mode-btn ${showAll ? 'alchemy-mode-btn--active' : ''}`}
                  onClick={() => setShowAll(true)}
                >
                  {t('ascensionCoin.allZones')}
                </button>
              </div>
            </div>

            {visibleZones.length === 0 ? (
              <p className="muted">{t('ascensionCoin.noZonesLeft')}</p>
            ) : (
              <div className="dungeon-table-scroll">
                <table className="dungeon-table musicbox-table coin-table">
                  <thead>
                    <tr>
                      <th>{t('ascensionCoin.zone')}</th>
                      <th>{t('ascensionCoin.green')}</th>
                      <th>{t('ascensionCoin.blue')}</th>
                      <th>{t('ascensionCoin.purple')}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {visibleZones.map((zone) => (
                      <tr key={zone.zone}>
                        <td>{zone.zone}</td>
                        {zone.treasures.map((treasure) => (
                          <td key={treasure.id} className={STATUS_CLASS[treasure.status]}>
                            {treasure.name}
                            <span className="coin-table__status">{statusLabel[treasure.status]}</span>
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </>
      )}
    </div>
  )
}

export default AscensionCoinPage
