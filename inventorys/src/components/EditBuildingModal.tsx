import type { FormEvent } from 'react'
import type { Building, BuildingDraft } from '../models/inventory'
import { Icon } from './Icon'

type EditBuildingModalProps = {
  building: Building
  onClose: () => void
  onSave: (building: BuildingDraft) => void
}

export function EditBuildingModal({ building, onClose, onSave }: EditBuildingModalProps) {
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    onSave({
      name: String(form.get('name')).trim(),
      type: building.type,
      address: String(form.get('address') || '').trim(),
    })
  }

  return (
    <div className="modal-backdrop edit-backdrop" onMouseDown={onClose}>
      <div className="modal edit-item-modal" role="dialog" aria-modal="true" aria-labelledby="edit-building-title" onMouseDown={(event) => event.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close"><Icon name="close" size={20} /></button>
        <p className="eyebrow">EDIT LOCATION</p>
        <h2 id="edit-building-title">Edit building</h2>
        <form onSubmit={submit}>
          <label>Building name<input name="name" defaultValue={building.name} required autoFocus /></label>
          <label>Address<input name="address" defaultValue={building.address} placeholder="Street address, city, postal code" /></label>
          <button className="submit-button" type="submit">Save changes</button>
        </form>
      </div>
    </div>
  )
}
