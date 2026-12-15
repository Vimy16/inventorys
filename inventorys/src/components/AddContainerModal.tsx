import { useState, type FormEvent } from 'react'
import type { Building, ContainerDraft, ContainerType } from '../models/inventory'
import { Icon } from './Icon'

type AddContainerModalProps = {
  buildings: Building[]
  defaultBuildingId?: string
  onClose: () => void
  onAdd: (draft: ContainerDraft) => void
}

export function AddContainerModal({ buildings, defaultBuildingId, onClose, onAdd }: AddContainerModalProps) {
  const [buildingId, setBuildingId] = useState(defaultBuildingId ?? buildings[0]?.id ?? '')
  const selectedBuilding = buildings.find((building) => building.id === buildingId)

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    onAdd({
      name: String(form.get('name')),
      location: String(form.get('location')),
      count: Number(form.get('count')),
      type: String(form.get('type')) as ContainerType,
      buildingId: String(form.get('buildingId')),
      warehouseRow: selectedBuilding?.type === 'Warehouse'
        ? String(form.get('warehouseRow') || '').trim() || undefined
        : undefined,
    })
  }

  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onMouseDown={(event) => event.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close"><Icon name="close" size={20} /></button>
        <p className="eyebrow">NEW INVENTORY</p>
        <h2 id="modal-title">Add a container</h2>
        <form onSubmit={submit}>
          <label>Name<input name="name" required placeholder="e.g. Camera equipment" /></label>
          <label>Location<input name="location" required placeholder="e.g. Studio shelf" /></label>
          <label>Building
            <select name="buildingId" value={buildingId} onChange={(event) => setBuildingId(event.target.value)} required>
              {buildings.map((building) => (
                <option key={building.id} value={building.id}>{building.name} ({building.type})</option>
              ))}
            </select>
          </label>
          {selectedBuilding?.type === 'Warehouse' && (
            <label>Warehouse row ID (optional)<input name="warehouseRow" placeholder="e.g. A1, A2, B3" /></label>
          )}
          <div className="form-row">
            <label>Type
              <select name="type" defaultValue="Box">
                <option>Box</option><option>Drawer</option><option>Shelf</option><option>Bag</option><option>Fridge</option>
              </select>
            </label>
            <label>Item count<input name="count" type="number" min="1" defaultValue="1" required /></label>
          </div>
          <button className="submit-button" type="submit">Add container</button>
        </form>
      </div>
    </div>
  )
}
