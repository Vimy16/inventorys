import { useState } from 'react'
import type { Building, Container, InventoryItem } from '../models/inventory'
import { formatDate } from '../utils/date'
import { Icon } from './Icon'
import { ContainerIllustration } from './ContainerIllustration'

type ContainerDetailModalProps = {
  container: Container
  building: Building
  onClose: () => void
  onEditItem: (item: InventoryItem) => void
  onAddItem: () => void
  onRemoveItem: (item: InventoryItem) => void
}

export function ContainerDetailModal({ container, building, onClose, onEditItem, onAddItem, onRemoveItem }: ContainerDetailModalProps) {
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
        <button className="modal-close" onClick={onClose} aria-label="Close container"><Icon name="close" size={20} /></button>
        <div className={`detail-banner ${container.color}`}><ContainerIllustration type={container.type} /></div>
        <div className="detail-content">
          <p className="eyebrow">{container.type.toUpperCase()}</p>
          <h2 id="container-title">{container.name}</h2>
          <p className="detail-location">
            <Icon name="map" size={15} />
            {building.name} ({building.type})
            {building.address ? ` · ${building.address}` : ''}
            {building.type === 'Warehouse' && container.warehouseRow && ` · Row ${container.warehouseRow}`}
            {' · '}{container.location}
          </p>
          <div className="detail-summary">
            <div><strong>{container.inventoryItems.length}</strong><span>Item types</span></div>
            <div><strong>{container.count}</strong><span>Total pieces</span></div>
          </div>
          <div className="items-heading">
            <h3>Items inside</h3>
            <div className="items-heading-actions">
              <button type="button" className="add-container-item-button" onClick={onAddItem}><Icon name="plus" size={15} />Add item</button>
              <div className="item-view-controls" role="group" aria-label="Item view">
                <button type="button" className={itemView === 'grid' ? 'view-toggle active' : 'view-toggle'} onClick={() => setItemView('grid')} aria-label="Grid view" aria-pressed={itemView === 'grid'}><Icon name="grid" size={15} /></button>
                <button type="button" className={itemView === 'list' ? 'view-toggle active' : 'view-toggle'} onClick={() => setItemView('list')} aria-label="List view" aria-pressed={itemView === 'list'}><Icon name="list" size={15} /></button>
              </div>
            </div>
          </div>
          <div className="container-item-search">
            <Icon name="search" size={17} />
            <input
              type="search"
              value={itemSearch}
              onChange={(event) => setItemSearch(event.target.value)}
              placeholder={`Search ${container.name}...`}
              aria-label={`Search items in ${container.name}`}
            />
          </div>
          <div className={itemView === 'grid' ? 'inventory-grid' : 'inventory-list'}>
            {visibleItems.map((item) => itemView === 'grid' ? (
              <div className="inventory-grid-card" key={item.id}>
                <button type="button" className="inventory-grid-edit" onClick={() => onEditItem(item)} aria-label={`Edit ${item.name}`}>
                  <div className="grid-item-icon"><Icon name="box" size={20} /></div>
                  <strong>{item.name}</strong>
                  {item.description && <span className="item-description">{item.description}</span>}
                  <span className="grid-item-meta">x{item.quantity}</span>
                  {item.expirationDate && <span className="expiration-badge">Expires {formatDate(item.expirationDate)}</span>}
                  {item.barcode && <span className="grid-barcode">#{item.barcode}</span>}
                </button>
                <button type="button" className="remove-item-button" onClick={() => onRemoveItem(item)} aria-label={`Remove ${item.name}`} title="Remove item">
                  <Icon name="close" size={14} />
                </button>
              </div>
            ) : (
              <div className="inventory-list-row" key={item.id}>
                <button type="button" className="inventory-list-edit" onClick={() => onEditItem(item)} aria-label={`Edit ${item.name}`}>
                  <div className="item-icon"><Icon name="box" size={17} /></div>
                  <div className="inventory-item-name">
                    <strong>{item.name}</strong>
                    {item.description && <span className="item-description">{item.description}</span>}
                    {item.expirationDate ? <span>Expires {formatDate(item.expirationDate)}</span> : item.barcode ? <span>Barcode {item.barcode}</span> : null}
                  </div>
                  <span className="quantity-badge">x{item.quantity}</span>
                </button>
                <button type="button" className="remove-item-button" onClick={() => onRemoveItem(item)} aria-label={`Remove ${item.name}`} title="Remove item">
                  <Icon name="close" size={14} />
                </button>
              </div>
            ))}
          </div>
          {visibleItems.length === 0 && (
            <p className="container-items-empty">
              {query ? 'No items match your search.' : 'This container is empty. Add an item to get started.'}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
