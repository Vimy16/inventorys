import type { RefObject } from 'react'
import { Icon } from './Icon'

type BarcodeScannerModalProps = {
  videoRef: RefObject<HTMLVideoElement | null>
  error: string
  onClose: () => void
}

export function BarcodeScannerModal({ videoRef, error, onClose }: BarcodeScannerModalProps) {
  return (
    <div className="modal-backdrop scanner-backdrop" onMouseDown={onClose}>
      <div className="scanner-modal" role="dialog" aria-modal="true" aria-labelledby="scanner-title" onMouseDown={(event) => event.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close scanner"><Icon name="close" size={20} /></button>
        <p className="eyebrow">BARCODE SCANNER</p>
        <h2 id="scanner-title">Scan an item</h2>
        <div className="scanner-view">
          <video ref={videoRef} muted playsInline />
          <div className="scan-guide" />
        </div>
        {error ? <p className="scanner-error">{error}</p> : <p className="scanner-status">Hold the barcode inside the frame</p>}
        <button className="submit-button" type="button" onClick={onClose}>Enter manually</button>
      </div>
    </div>
  )
}
