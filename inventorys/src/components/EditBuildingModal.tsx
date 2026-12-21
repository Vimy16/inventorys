import type { FormEvent } from 'react'
import type { Building, BuildingDraft } from '../models/inventory'
import { Icon } from './Icon'
import { useTranslation } from 'react-i18next'

type EditBuildingModalProps = {
  building: Building
  onClose: () => void
  onSave: (building: BuildingDraft) => void
}

export function EditBuildingModal({ building, onClose, onSave }: EditBuildingModalProps) {
  const { t } = useTranslation()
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
        <button className="modal-close" onClick={onClose} aria-label={t('common.close')}><Icon name="close" size={20} /></button>
        <p className="eyebrow">{t('form.editLocation')}</p>
        <h2 id="edit-building-title">{t('form.editBuilding')}</h2>
        <form onSubmit={submit}>
          <label>{t('form.buildingName')}<input name="name" defaultValue={building.name} required autoFocus /></label>
          <label>{t('form.address')}<input name="address" defaultValue={building.address} placeholder={t('form.addressPlaceholder')} /></label>
          <button className="submit-button" type="submit">{t('common.saveChanges')}</button>
        </form>
      </div>
    </div>
  )
}
