import type { Building, Container } from '../models/inventory'
import { ContainerCard } from './ContainerCard'
import { Icon } from './Icon'
import { useTranslation } from 'react-i18next'

type ContainerGridProps = {
  containers: Container[]
  onOpen: (container: Container) => void
  onEdit: (container: Container) => void
  favoriteContainerIds: number[]
  onToggleFavorite: (container: Container) => void
  searchQuery: string
  getBuilding: (buildingId: string) => Building
  isFavoritesView: boolean
}

export function ContainerGrid({
  containers,
  onOpen,
  onEdit,
  favoriteContainerIds,
  onToggleFavorite,
  searchQuery,
  getBuilding,
  isFavoritesView,
}: ContainerGridProps) {
  const { t } = useTranslation()
  if (containers.length === 0) {
    return (
      <div className="empty-state">
        <Icon name={isFavoritesView ? 'heart' : 'search'} size={28} />
        <h2>{isFavoritesView ? (searchQuery ? t('empty.noMatchingFavorites') : t('empty.noFavoriteContainers')) : t('empty.noItemsFound')}</h2>
        <p>{isFavoritesView && !searchQuery ? t('empty.favoriteHint') : t('common.tryAnotherSearch')}</p>
      </div>
    )
  }

  return (
    <div className="container-grid">
      {containers.map((container) => (
        <ContainerCard
          key={container.id}
          container={container}
          building={getBuilding(container.buildingId)}
          onOpen={onOpen}
          onEdit={onEdit}
          isFavorite={favoriteContainerIds.includes(container.id)}
          onToggleFavorite={onToggleFavorite}
          searchQuery={searchQuery}
        />
      ))}
    </div>
  )
}
