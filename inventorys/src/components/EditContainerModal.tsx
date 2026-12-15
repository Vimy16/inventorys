import type { FormEvent } from 'react'
import type { Container } from '../models/inventory'
import { Icon } from './Icon'

type EditContainerModalProps = {
  container: Container
  onClose: () => void
  onSave: (name: string) => void
}

export function EditContainerModal({ container, onClose, onSave }: EditContainerModalProps) {
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    onSave(String(form.get('name')).trim())
  }

  return (
    <div className="modal-backdrop edit-backdrop" onMouseDown={onClose}>
      <div className="modal edit-item-modal" role="dialog" aria-modal="true" aria-labelledby="edit-container-title" onMouseDown={(event) => event.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close"><Icon name="close" size={20} /></button>
        <p className="eyebrow">EDIT CONTAINER</p>
        <h2 id="edit-container-title">Rename container</h2>
        <form onSubmit={submit}>
          <label>Container title<input name="name" defaultValue={container.name} required autoFocus /></label>
          <button className="submit-button" type="submit">Save changes</button>
        </form>
      </div>
    </div>
  )
}
