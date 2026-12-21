import type { FormEvent } from 'react'
import type { BuildingDraft, BuildingType } from '../models/inventory'
import { Icon } from './Icon'
import { useTranslation } from 'react-i18next'

type AddBuildingModalProps = {
  onClose: () => void
  onAdd: (draft: BuildingDraft) => void
}

export function AddBuildingModal({ onClose, onAdd }: AddBuildingModalProps) {
  const { t } = useTranslation()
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
        <button className="modal-close" onClick={onClose} aria-label={t('common.close')}><Icon name="close" size={20} /></button>
        <p className="eyebrow">{t('form.newLocation')}</p>
        <h2 id="add-building-title">{t('form.addBuilding')}</h2>
        <form onSubmit={submit}>
          <label>{t('form.buildingName')}<input name="name" required autoFocus placeholder={t('form.northWarehouse')} /></label>
          <label>{t('form.buildingType')}
            <select name="type" defaultValue="House">
              <option value="House">{t('type.house')}</option><option value="Warehouse">{t('type.warehouse')}</option><option value="Garage">{t('type.garage')}</option>
            </select>
          </label>
          <label>{t('form.address')}<input name="address" placeholder={t('form.addressPlaceholder')} /></label>
          <button className="submit-button" type="submit">{t('form.addBuilding')}</button>
        </form>
      </div>
    </div>
  )
}
