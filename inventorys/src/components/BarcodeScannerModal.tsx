import type { RefObject } from 'react'
import { Icon } from './Icon'
import { useTranslation } from 'react-i18next'

type BarcodeScannerModalProps = {
  videoRef: RefObject<HTMLVideoElement | null>
  error: string
  onClose: () => void
}

export function BarcodeScannerModal({ videoRef, error, onClose }: BarcodeScannerModalProps) {
  const { t } = useTranslation()
  return (
    <div className="modal-backdrop scanner-backdrop" onMouseDown={onClose}>
      <div className="scanner-modal" role="dialog" aria-modal="true" aria-labelledby="scanner-title" onMouseDown={(event) => event.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label={t('scanner.close')}><Icon name="close" size={20} /></button>
        <p className="eyebrow">{t('scanner.title')}</p>
        <h2 id="scanner-title">{t('scanner.scanItem')}</h2>
        <div className="scanner-view">
          <video ref={videoRef} muted playsInline />
          <div className="scan-guide" />
        </div>
        {error ? <p className="scanner-error">{error}</p> : <p className="scanner-status">{t('scanner.holdBarcode')}</p>}
        <button className="submit-button" type="button" onClick={onClose}>{t('scanner.enterManually')}</button>
      </div>
    </div>
  )
}
