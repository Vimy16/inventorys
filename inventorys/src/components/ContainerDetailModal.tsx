import { useState } from 'react'
import type { Building, Container, InventoryItem } from '../models/inventory'
import { formatDate } from '../utils/date'
import { Icon } from './Icon'
import { ContainerIllustration } from './ContainerIllustration'
import { useTranslation } from 'react-i18next'

type ContainerDetailModalProps = {
  container: Container
  building: Building
  onClose: () => void
  onEditItem: (item: InventoryItem) => void
  onAddItem: () => void
  onRemoveItem: (item: InventoryItem) => void
}

export function ContainerDetailModal({ container, building, onClose, onEditItem, onAddItem, onRemoveItem }: ContainerDetailModalProps) {
  const { t, i18n } = useTranslation()
  const [itemView, setItemView] = useState<'grid' | 'list'>('grid')
  const [itemSearch, setItemSearch] = useState('')
  const query = itemSearch.trim().toLowerCase()
  const visibleItems = container.inventoryItems.filter((item) =>
    !query ||
    item.name.toLowerCase().includes(query) ||
    item.description?.toLowerCase().includes(query) ||
    item.barcode?.toLowerCase().includes(query) ||
    item.expirationDate?.includes(query)
  )

  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <div className="container-detail" role="dialog" aria-modal="true" aria-labelledby="container-title" onMouseDown={(event) => event.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label={t('common.close')}><Icon name="close" size={20} /></button>
        <div className={`detail-banner ${container.color}`}><ContainerIllustration type={container.type} /></div>
        <div className="detail-content">
          <p className="eyebrow">{t(`type.${container.type.toLowerCase()}`).toUpperCase()}</p>
          <h2 id="container-title">{container.name}</h2>
          <p className="detail-location">
            <Icon name="map" size={15} />
            {building.name} ({t(`type.${building.type.toLowerCase()}`)})
            {building.address ? ` · ${building.address}` : ''}
            {building.type === 'Warehouse' && container.warehouseRow && ` · ${t('itemList.row', { row: container.warehouseRow })}`}
            {' · '}{container.location}
          </p>
          <div className="detail-summary">
            <div><strong>{container.inventoryItems.length}</strong><span>{t('container.itemTypes')}</span></div>
            <div><strong>{container.count}</strong><span>{t('container.totalPieces')}</span></div>
          </div>
          <div className="items-heading">
            <h3>{t('container.inside')}</h3>
            <div className="items-heading-actions">
              <button type="button" className="add-container-item-button" onClick={onAddItem}><Icon name="plus" size={15} />{t('form.addItem')}</button>
              <div className="item-view-controls" role="group" aria-label={t('container.itemView')}>
                <button type="button" className={itemView === 'grid' ? 'view-toggle active' : 'view-toggle'} onClick={() => setItemView('grid')} aria-label={t('container.gridView')} aria-pressed={itemView === 'grid'}><Icon name="grid" size={15} /></button>
                <button type="button" className={itemView === 'list' ? 'view-toggle active' : 'view-toggle'} onClick={() => setItemView('list')} aria-label={t('container.listView')} aria-pressed={itemView === 'list'}><Icon name="list" size={15} /></button>
              </div>
            </div>
          </div>
          <div className="container-item-search">
            <Icon name="search" size={17} />
            <input
              type="search"
              value={itemSearch}
              onChange={(event) => setItemSearch(event.target.value)}
              placeholder={t('container.search', { name: container.name })}
              aria-label={t('container.searchItems', { name: container.name })}
            />
          </div>
          <div className={itemView === 'grid' ? 'inventory-grid' : 'inventory-list'}>
            {visibleItems.map((item) => itemView === 'grid' ? (
              <div className="inventory-grid-card" key={item.id}>
                <button type="button" className="inventory-grid-edit" onClick={() => onEditItem(item)} aria-label={t('container.editItem', { name: item.name })}>
                  <div className="grid-item-icon"><Icon name="box" size={20} /></div>
                  <strong>{item.name}</strong>
                  {item.description && <span className="item-description">{item.description}</span>}
                  <span className="grid-item-meta">x{item.quantity}</span>
                  {item.expirationDate && <span className="expiration-badge">{t('itemList.expires', { date: formatDate(item.expirationDate, i18n.language) })}</span>}
                  {item.barcode && <span className="grid-barcode">#{item.barcode}</span>}
                </button>
                <button type="button" className="remove-item-button" onClick={() => onRemoveItem(item)} aria-label={t('container.removeItem', { name: item.name })} title={t('container.removeItemTitle')}>
                  <Icon name="close" size={14} />
                </button>
              </div>
            ) : (
              <div className="inventory-list-row" key={item.id}>
                <button type="button" className="inventory-list-edit" onClick={() => onEditItem(item)} aria-label={t('container.editItem', { name: item.name })}>
                  <div className="item-icon"><Icon name="box" size={17} /></div>
                  <div className="inventory-item-name">
                    <strong>{item.name}</strong>
                    {item.description && <span className="item-description">{item.description}</span>}
                    {item.expirationDate ? <span>{t('itemList.expires', { date: formatDate(item.expirationDate, i18n.language) })}</span> : item.barcode ? <span>{t('itemList.barcode', { barcode: item.barcode })}</span> : null}
                  </div>
                  <span className="quantity-badge">x{item.quantity}</span>
                </button>
                <button type="button" className="remove-item-button" onClick={() => onRemoveItem(item)} aria-label={t('container.removeItem', { name: item.name })} title={t('container.removeItemTitle')}>
                  <Icon name="close" size={14} />
                </button>
              </div>
            ))}
          </div>
          {visibleItems.length === 0 && (
            <p className="container-items-empty">
              {query ? t('container.emptySearch') : t('container.empty')}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
