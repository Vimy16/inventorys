import type { Building, Container, InventoryItem } from '../models/inventory'
import { formatDate } from '../utils/date'
import { Icon } from './Icon'
import { useTranslation } from 'react-i18next'

export type LocatedInventoryItem = {
  item: InventoryItem
  container: Container
  building: Building
}

type AllItemsViewProps = {
  items: LocatedInventoryItem[]
  searchQuery: string
  onNavigateToItem: (container: Container, building: Building, item: InventoryItem) => void
}

export function AllItemsView({ items, searchQuery, onNavigateToItem }: AllItemsViewProps) {
  const { t, i18n } = useTranslation()
  const query = searchQuery.trim().toLowerCase()
  const visibleItems = items.filter(({ item, container, building }) => {
    const location = `${container.name} ${container.location} ${building.name} ${building.type} ${building.address} ${container.warehouseRow ?? ''}`.toLowerCase()
    return !query ||
      item.name.toLowerCase().includes(query) ||
      item.description?.toLowerCase().includes(query) ||
      item.barcode?.toLowerCase().includes(query) ||
      item.expirationDate?.includes(query) ||
      location.includes(query)
  })

  if (visibleItems.length === 0) {
    return (
      <div className="empty-state">
        <Icon name="search" size={28} />
        <h2>{query ? t('empty.noItemsFound') : t('empty.inventoryEmpty')}</h2>
        <p>{query ? t('common.tryAnotherSearch') : t('empty.addContainer')}</p>
      </div>
    )
  }

  return (
    <div className="all-items-list">
      {visibleItems.map(({ item, container, building }) => {
        const itemKey = `${container.id}-${item.id}`

        return (
          <div className="all-item-entry" key={itemKey}>
            <div className="all-item-row">
              <div className="all-item-icon"><Icon name="box" size={18} /></div>
              <div className="all-item-details">
                <strong>{item.name}</strong>
                {item.description && <span className="all-item-description">{item.description}</span>}
                <span className="all-item-location">
                  {t('itemList.in')} <b>{container.name}</b> · {building.name} ({t(`type.${building.type.toLowerCase()}`)})
                  {building.address && ` · ${building.address}`}
                  {building.type === 'Warehouse' && container.warehouseRow && ` · ${t('itemList.row', { row: container.warehouseRow })}`}
                  {' · '}{container.location}
                </span>
                {(item.barcode || item.expirationDate) && (
                  <span className="all-item-extra">
                    {item.barcode && t('itemList.barcode', { barcode: item.barcode })}
                    {item.barcode && item.expirationDate && ' · '}
                    {item.expirationDate && t('itemList.expires', { date: formatDate(item.expirationDate, i18n.language) })}
                  </span>
                )}
              </div>
              <span className="all-item-quantity">x{item.quantity}</span>
            </div>
            <button
              type="button"
              className="item-location-link"
              aria-label={t('itemList.goToLocationOf', { name: item.name })}
              onClick={() => onNavigateToItem(container, building, item)}
            >
              {t('itemList.goToLocation')}
            </button>
          </div>
        )
      })}
    </div>
  )
}
