import type { FormEvent } from 'react'
import type { BuildingDraft, BuildingType } from '../models/inventory'
import { Icon } from './Icon'

type AddBuildingModalProps = {
  onClose: () => void
  onAdd: (draft: BuildingDraft) => void
}

export function AddBuildingModal({ onClose, onAdd }: AddBuildingModalProps) {
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    onAdd({
      name: String(form.get('name')).trim(),
      type: String(form.get('type')) as BuildingType,
      address: String(form.get('address') || '').trim(),
    })
  }

  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="add-building-title" onMouseDown={(event) => event.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close"><Icon name="close" size={20} /></button>
        <p className="eyebrow">NEW LOCATION</p>
        <h2 id="add-building-title">Add a building</h2>
        <form onSubmit={submit}>
          <label>Building name<input name="name" required autoFocus placeholder="e.g. North warehouse" /></label>
          <label>Building type
            <select name="type" defaultValue="House">
              <option>House</option><option>Warehouse</option><option>Garage</option>
            </select>
          </label>
          <label>Address<input name="address" placeholder="Street address, city, postal code" /></label>
          <button className="submit-button" type="submit">Add building</button>
        </form>
      </div>
    </div>
  )
}
