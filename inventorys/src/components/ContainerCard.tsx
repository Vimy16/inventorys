import type { Building, Container } from '../models/inventory'
import { Icon } from './Icon'
import { ContainerIllustration } from './ContainerIllustration'

type ContainerCardProps = {
  container: Container
  building: Building
  onOpen: (container: Container) => void
  onEdit: (container: Container) => void
  isFavorite: boolean
  onToggleFavorite: (container: Container) => void
  searchQuery: string
}

export function ContainerCard({ container, building, onOpen, onEdit, isFavorite, onToggleFavorite, searchQuery }: ContainerCardProps) {
  const query = searchQuery.toLowerCase()
  const matchingItems = query
    ? container.inventoryItems.filter((item) =>
      item.name.toLowerCase().includes(query) ||
      item.description?.toLowerCase().includes(query) ||
      item.barcode?.toLowerCase().includes(query) ||
      item.expirationDate?.includes(query)
    )
    : []

  return (
    <article
      className="container-card"
      role="button"
      tabIndex={0}
      onClick={() => onOpen(container)}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          onOpen(container)
        }
      }}
      aria-label={`Open ${container.name} container`}
    >
      <button
        type="button"
        className={isFavorite ? 'favorite-toggle-button active' : 'favorite-toggle-button'}
        aria-label={isFavorite ? `Remove ${container.name} from favorites` : `Add ${container.name} to favorites`}
        title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        aria-pressed={isFavorite}
        onClick={(event) => {
          event.stopPropagation()
          onToggleFavorite(container)
        }}
        onKeyDown={(event) => event.stopPropagation()}
      >
        <Icon name="heart" size={18} />
      </button>
      <div className={`container-visual ${container.color}`}>
        <ContainerIllustration type={container.type} />
      </div>
      <div className="card-details">
        <div className="card-title-row">
          <h2>{container.name}</h2>
          <button
            type="button"
            className="more-button"
            aria-label={`Edit ${container.name}`}
            title="Edit container title"
            onClick={(event) => {
              event.stopPropagation()
              onEdit(container)
            }}
            onKeyDown={(event) => event.stopPropagation()}
          >
            <Icon name="pencil" size={16} />
          </button>
        </div>
        <p>
          <Icon name="map" size={14} />
          {building.name} ({building.type})
          {building.address ? ` · ${building.address}` : ''}
          {building.type === 'Warehouse' && container.warehouseRow ? ` · Row ${container.warehouseRow}` : ''}
          {' · '}{container.location}
        </p>
        {matchingItems.length > 0 && (
          <div className="card-match" title={matchingItems.map((item) => item.name).join(', ')}>
            <span>Matches:</span> {matchingItems.map((item) => item.name).join(', ')}
          </div>
        )}
        <div className="card-meta">
          <span>{container.count} items</span>
        </div>
      </div>
    </article>
  )
}
