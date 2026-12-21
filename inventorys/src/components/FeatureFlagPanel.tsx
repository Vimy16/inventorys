import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { IFlagsmithFeature } from '@flagsmith/flagsmith'
import type { FeatureFlags } from '../flagsmithClient'
import { refreshFeatureFlags } from '../flagsmithClient'
import { Icon } from './Icon'

type FeatureFlagPanelProps = {
  onClose: () => void
  serverFlags: FeatureFlags
  overrides: Record<string, boolean>
  onOverride: (name: string, enabled: boolean) => void
  onResetOverride: (name: string) => void
}

type FeatureFlagEntry = [string, IFlagsmithFeature]

export function FeatureFlagPanel({ onClose, serverFlags, overrides, onOverride, onResetOverride }: FeatureFlagPanelProps) {
  const { t } = useTranslation()
  const [status, setStatus] = useState<'loading' | 'error' | 'ready'>('loading')

  useEffect(() => {
    let isMounted = true
    void refreshFeatureFlags().then(() => {
      if (isMounted) setStatus('ready')
    }).catch((error: unknown) => {
      console.error('Unable to load Flagsmith flags:', error)
      if (isMounted) setStatus('error')
    })
    return () => {
      isMounted = false
    }
  }, [])

  const flags: FeatureFlagEntry[] = Object.entries(serverFlags)
    .sort(([left], [right]) => left.localeCompare(right))

  return (
    <div className="modal-backdrop feature-flag-backdrop" onMouseDown={onClose}>
      <section
        className="feature-flag-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="feature-flag-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <header className="feature-flag-header">
          <div>
            <p className="eyebrow">{t('featureFlags.development')}</p>
            <h2 id="feature-flag-title">{t('featureFlags.title')}</h2>
          </div>
          <button type="button" className="modal-close" onClick={onClose} aria-label={t('common.close')}>
            <Icon name="close" size={20} />
          </button>
        </header>
        <p className="feature-flag-description">{t('featureFlags.description')}</p>
        <div className="feature-flag-list" aria-live="polite">
          {status === 'loading' && <p className="feature-flag-message">{t('featureFlags.loading')}</p>}
          {status === 'error' && (
            <p className="feature-flag-message error">{t('featureFlags.error')}</p>
          )}
          {status === 'ready' && flags.map(([name, flag]) => (
            <article className="feature-flag-row" key={name}>
              <div className="feature-flag-name">{name}</div>
              <button
                type="button"
                role="switch"
                aria-label={t('featureFlags.toggleFlag', { name })}
                aria-checked={overrides[name] ?? flag.enabled}
                className={(overrides[name] ?? flag.enabled) ? 'settings-switch feature-flag-toggle active' : 'settings-switch feature-flag-toggle'}
                onClick={() => onOverride(name, !(overrides[name] ?? flag.enabled))}
              >
                <span />
              </button>
              <div className="feature-flag-server-default">
                {t('featureFlags.serverDefault')}: {t(flag.enabled ? 'featureFlags.enabled' : 'featureFlags.disabled')}
              </div>
              {Object.hasOwn(overrides, name) && (
                <button type="button" className="feature-flag-reset" onClick={() => onResetOverride(name)}>
                  {t('featureFlags.useServerDefault')}
                </button>
              )}
              {flag.value !== null && (
                <div className="feature-flag-value">
                  <span>{t('featureFlags.value')}</span>
                  <code>{String(flag.value)}</code>
                </div>
              )}
            </article>
          ))}
        </div>
        <footer className="feature-flag-footer">
          <span>{t('featureFlags.shortcut')}</span>
          <button
            type="button"
            className="feature-flag-refresh"
            onClick={() => {
              setStatus('loading')
              void refreshFeatureFlags().then(() => setStatus('ready')).catch((error: unknown) => {
                console.error('Unable to load Flagsmith flags:', error)
                setStatus('error')
              })
            }}
            disabled={status === 'loading'}
          >
            {t('featureFlags.refresh')}
          </button>
        </footer>
      </section>
    </div>
  )
}
