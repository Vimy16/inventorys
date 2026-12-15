import type { FormEvent } from 'react'
import type { InventoryItem } from '../models/inventory'
import { Icon } from './Icon'

type EditItemModalProps = {
  item: InventoryItem
  onClose: () => void
  onSave: (item: InventoryItem) => void
}

export function EditItemModal({ item, onClose, onSave }: EditItemModalProps) {
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    onSave({
      ...item,
      name: String(form.get('name')).trim(),
      description: String(form.get('description') || '').trim() || undefined,
      quantity: Number(form.get('quantity')),
      barcode: String(form.get('barcode') || '') || undefined,
      expirationDate: String(form.get('expirationDate') || '') || undefined,
    })
  }

  return (
    <div className="modal-backdrop edit-backdrop" onMouseDown={onClose}>
      <div className="modal edit-item-modal" role="dialog" aria-modal="true" aria-labelledby="edit-item-title" onMouseDown={(event) => event.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close item editor"><Icon name="close" size={20} /></button>
        <p className="eyebrow">EDIT INVENTORY ITEM</p>
        <h2 id="edit-item-title">{item.name}</h2>
        <form onSubmit={submit}>
          <label>Name<input name="name" defaultValue={item.name} required /></label>
          <label>Description (optional)<textarea name="description" rows={3} defaultValue={item.description ?? ''} placeholder="Details about this item" /></label>
          <div className="form-row">
            <label>Quantity<input name="quantity" type="number" min="1" defaultValue={item.quantity} required /></label>
            <label>Barcode<input name="barcode" defaultValue={item.barcode ?? ''} placeholder="Optional" /></label>
          </div>
          <label>Expiration date (optional)<input name="expirationDate" type="date" defaultValue={item.expirationDate ?? ''} /></label>
          <button className="submit-button" type="submit">Save changes</button>
        </form>
      </div>
    </div>
  )
}
