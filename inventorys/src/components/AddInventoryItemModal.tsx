import type { FormEvent } from 'react'
import type { Container, InventoryItem } from '../models/inventory'
import { Icon } from './Icon'

type AddInventoryItemModalProps = {
  container: Container
  barcode: string
  onBarcodeChange: (value: string) => void
  onClose: () => void
  onScan: () => void
  onAdd: (item: InventoryItem) => void
}

export function AddInventoryItemModal({ container, barcode, onBarcodeChange, onClose, onScan, onAdd }: AddInventoryItemModalProps) {
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    onAdd({
      id: Date.now(),
      name: String(form.get('name')).trim(),
      description: String(form.get('description') || '').trim() || undefined,
      quantity: Number(form.get('quantity')),
      barcode: String(form.get('barcode') || '').trim() || undefined,
      expirationDate: String(form.get('expirationDate') || '') || undefined,
    })
  }

  return (
    <div className="modal-backdrop edit-backdrop" onMouseDown={onClose}>
      <div className="modal edit-item-modal" role="dialog" aria-modal="true" aria-labelledby="add-inventory-item-title" onMouseDown={(event) => event.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close item form"><Icon name="close" size={20} /></button>
        <p className="eyebrow">ADD TO {container.name.toUpperCase()}</p>
        <h2 id="add-inventory-item-title">Add an item</h2>
        <form onSubmit={submit}>
          <label>Name<input name="name" required autoFocus placeholder="e.g. Canned tomatoes" /></label>
          <label>Description (optional)<textarea name="description" rows={3} placeholder="Details about this item" /></label>
          <div className="form-row">
            <label>Quantity<input name="quantity" type="number" min="1" defaultValue="1" required /></label>
            <label className="barcode-field">
              <span>Barcode</span>
              <div className="barcode-input-row">
                <input name="barcode" value={barcode} onChange={(event) => onBarcodeChange(event.target.value)} placeholder="Optional" />
                <button type="button" className="scan-button" onClick={onScan}><Icon name="camera" size={18} />Scan</button>
              </div>
            </label>
          </div>
          <label>Expiration date (optional)<input name="expirationDate" type="date" /></label>
          <button className="submit-button" type="submit">Add item</button>
        </form>
      </div>
    </div>
  )
}
