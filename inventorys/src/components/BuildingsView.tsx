import type { Building, Container } from '../models/inventory'
import { Icon } from './Icon'
import { useTranslation } from 'react-i18next'

type BuildingsViewProps = {
  buildings: Building[]
  containers: Container[]
  searchQuery: string
  onOpenBuilding: (building: Building) => void
  onEditBuilding: (building: Building) => void
}

export function BuildingsView({ buildings, containers, searchQuery, onOpenBuilding, onEditBuilding }: BuildingsViewProps) {
  const { t } = useTranslation()
  const query = searchQuery.trim().toLowerCase()
  const visibleBuildings = buildings.filter((building) => {
    const buildingContainers = containers.filter((container) => container.buildingId === building.id)
    return !query ||
      building.name.toLowerCase().includes(query) ||
      building.type.toLowerCase().includes(query) ||
      building.address.toLowerCase().includes(query) ||
      buildingContainers.some((container) =>
        container.name.toLowerCase().includes(query) ||
        container.location.toLowerCase().includes(query) ||
        container.warehouseRow?.toLowerCase().includes(query) ||
        container.inventoryItems.some((item) =>
          item.name.toLowerCase().includes(query) ||
          item.description?.toLowerCase().includes(query) ||
          item.barcode?.toLowerCase().includes(query)
        )
      )
  })

  if (visibleBuildings.length === 0) {
    return (
      <div className="empty-state">
        <Icon name="map" size={28} />
        <h2>{query ? t('empty.noLocationsFound') : t('empty.noBuildings')}</h2>
        <p>{query ? t('common.tryAnotherSearch') : t('empty.addBuilding')}</p>
      </div>
    )
  }

  return (
    <div className="buildings-grid">
      {visibleBuildings.map((building) => {
        const buildingContainers = containers.filter((container) => container.buildingId === building.id)
        const warehouseRows = [...new Set(buildingContainers.flatMap((container) =>
          container.warehouseRow ? [container.warehouseRow] : []
        ))].sort()

        return (
          <article
            className={`building-card building-${building.type.toLowerCase()}`}
            key={building.id}
          >
            <button
              type="button"
              className="building-card-open"
              onClick={() => onOpenBuilding(building)}
              aria-label={t('building.open', { name: building.name, type: t(`type.${building.type.toLowerCase()}`), count: buildingContainers.length })}
            >
              <div className="building-icon">
                <Icon
                  name={building.type === 'House' ? 'house' : building.type === 'Garage' ? 'garage' : 'building'}
                  size={25}
                />
              </div>
              <span className="building-type">{t(`type.${building.type.toLowerCase()}`)}</span>
              <strong>{building.name}</strong>
              <span className="building-address">{building.address || t('app.addressNotSet')}</span>
              <span className="building-container-count">{t('building.containers', { count: buildingContainers.length })}</span>
              {building.type === 'Warehouse' && warehouseRows.length > 0 && (
                <span className="warehouse-row-chips">
                  {warehouseRows.map((row) => <span className="warehouse-row-chip" key={row}>{row}</span>)}
                </span>
              )}
            </button>
            <button
              type="button"
              className="edit-icon-button building-edit-button"
              aria-label={t('building.edit', { name: building.name })}
              title={t('app.editLocation')}
              onClick={() => onEditBuilding(building)}
            >
              <Icon name="pencil" size={16} />
            </button>
          </article>
        )
      })}
    </div>
  )
}
