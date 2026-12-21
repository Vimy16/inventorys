import type { FormEvent } from 'react'
import type { Container } from '../models/inventory'
import { Icon } from './Icon'
import { useTranslation } from 'react-i18next'

type EditContainerModalProps = {
  container: Container
  onClose: () => void
  onSave: (name: string) => void
}

export function EditContainerModal({ container, onClose, onSave }: EditContainerModalProps) {
  const { t } = useTranslation()
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    onSave(String(form.get('name')).trim())
  }

  return (
    <div className="modal-backdrop edit-backdrop" onMouseDown={onClose}>
      <div className="modal edit-item-modal" role="dialog" aria-modal="true" aria-labelledby="edit-container-title" onMouseDown={(event) => event.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label={t('common.close')}><Icon name="close" size={20} /></button>
        <p className="eyebrow">{t('form.editContainer')}</p>
        <h2 id="edit-container-title">{t('form.renameContainer')}</h2>
        <form onSubmit={submit}>
          <label>{t('form.containerTitle')}<input name="name" defaultValue={container.name} required autoFocus /></label>
          <button className="submit-button" type="submit">{t('common.saveChanges')}</button>
        </form>
      </div>
    </div>
  )
}
