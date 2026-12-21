import { useState, type FormEvent } from 'react'
import type { Building, ContainerDraft, ContainerType } from '../models/inventory'
import { Icon } from './Icon'
import { useTranslation } from 'react-i18next'

type AddContainerModalProps = {
  buildings: Building[]
  defaultBuildingId?: string
  onClose: () => void
  onAdd: (draft: ContainerDraft) => void
}

export function AddContainerModal({ buildings, defaultBuildingId, onClose, onAdd }: AddContainerModalProps) {
  const { t } = useTranslation()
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
        <button className="modal-close" onClick={onClose} aria-label={t('common.close')}><Icon name="close" size={20} /></button>
        <p className="eyebrow">{t('form.newInventory')}</p>
        <h2 id="modal-title">{t('form.addContainer')}</h2>
        <form onSubmit={submit}>
          <label>{t('form.name')}<input name="name" required placeholder={t('form.cameraEquipment')} /></label>
          <label>{t('form.location')}<input name="location" required placeholder={t('form.studioShelf')} /></label>
          <label>{t('form.building')}
            <select name="buildingId" value={buildingId} onChange={(event) => setBuildingId(event.target.value)} required>
              {buildings.map((building) => (
                <option key={building.id} value={building.id}>{building.name} ({t(`type.${building.type.toLowerCase()}`)})</option>
              ))}
            </select>
          </label>
          {selectedBuilding?.type === 'Warehouse' && (
            <label>{t('form.warehouseRow')}<input name="warehouseRow" placeholder={t('form.rowExample')} /></label>
          )}
          <div className="form-row">
            <label>{t('form.type')}
              <select name="type" defaultValue="Box">
                <option value="Box">{t('type.box')}</option><option value="Drawer">{t('type.drawer')}</option><option value="Shelf">{t('type.shelf')}</option><option value="Bag">{t('type.bag')}</option><option value="Fridge">{t('type.fridge')}</option>
              </select>
            </label>
            <label>{t('form.itemCount')}<input name="count" type="number" min="1" defaultValue="1" required /></label>
          </div>
          <button className="submit-button" type="submit">{t('form.addContainer')}</button>
        </form>
      </div>
    </div>
  )
}
