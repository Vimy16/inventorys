import { useCallback, useEffect, useMemo, useState, useSyncExternalStore } from 'react'
import { useTranslation } from 'react-i18next'
import i18n from './i18n'
import { getFeatureFlagsSnapshot, subscribeToFeatureFlags } from './flagsmithClient'
import './App.css'
import { AllItemsView } from './components/AllItemsView'
import { AddBuildingModal } from './components/AddBuildingModal'
import { AddInventoryItemModal } from './components/AddInventoryItemModal'
import { AddContainerModal } from './components/AddContainerModal'
import { BarcodeScannerModal } from './components/BarcodeScannerModal'
import { BuildingsView } from './components/BuildingsView'
import { ContainerDetailModal } from './components/ContainerDetailModal'
import { ContainerGrid } from './components/ContainerGrid'
import { EditBuildingModal } from './components/EditBuildingModal'
import { EditContainerModal } from './components/EditContainerModal'
import { EditItemModal } from './components/EditItemModal'
import { FeatureFlagPanel } from './components/FeatureFlagPanel'
import { Icon } from './components/Icon'
import { Sidebar } from './components/Sidebar'
import { sampleBuildings } from './data/sampleBuildings'
import { sampleContainers } from './data/sampleContainers'
import { useBarcodeScanner } from './hooks/useBarcodeScanner'
import type { Building, BuildingDraft, Container, ContainerDraft, InventoryItem } from './models/inventory'

function App() {
  const { t } = useTranslation()
  const [activeNav, setActiveNav] = useState('All items')
  const [search, setSearch] = useState('')
  const [updatesEnabled, setUpdatesEnabled] = useState(() => {
    const saved = localStorage.getItem('inventorys-updates-enabled')
    return saved === null ? true : saved === 'true'
  })
  const [buildings, setBuildings] = useState<Building[]>(sampleBuildings)
  const [containers, setContainers] = useState<Container[]>(sampleContainers)
  const [favoriteContainerIds, setFavoriteContainerIds] = useState<number[]>([])
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [isAddBuildingOpen, setIsAddBuildingOpen] = useState(false)
  const [editingContainer, setEditingContainer] = useState<Container | null>(null)
  const [editingBuilding, setEditingBuilding] = useState<Building | null>(null)
  const [barcode, setBarcode] = useState('')
  const [isScannerOpen, setIsScannerOpen] = useState(false)
  const [selectedBuildingId, setSelectedBuildingId] = useState<string | null>(null)
  const [selectedContainer, setSelectedContainer] = useState<Container | null>(null)
  const [editingItem, setEditingItem] = useState<InventoryItem | null>(null)
  const [isAddInventoryItemOpen, setIsAddInventoryItemOpen] = useState(false)
  const [isFeatureFlagPanelOpen, setIsFeatureFlagPanelOpen] = useState(false)
  const serverFlags = useSyncExternalStore(subscribeToFeatureFlags, getFeatureFlagsSnapshot, getFeatureFlagsSnapshot)
  const [featureFlagOverrides, setFeatureFlagOverrides] = useState<Record<string, boolean>>({})

  useEffect(() => {
    if (!import.meta.env.DEV) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'F4') {
        event.preventDefault()
        setIsFeatureFlagPanelOpen((isOpen) => !isOpen)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const onBarcodeDetected = useCallback((value: string) => {
    setBarcode(value)
    setIsScannerOpen(false)
  }, [])
  const scanner = useBarcodeScanner(isScannerOpen, onBarcodeDetected)

  const buildingsById = useMemo(() => new Map(buildings.map((building) => [building.id, building])), [buildings])
  const getBuilding = useCallback((buildingId: string): Building => {
    const building = buildingsById.get(buildingId)
    if (!building) throw new Error(`Unknown building: ${buildingId}`)
    return building
  }, [buildingsById])
  const selectedBuilding = selectedBuildingId ? getBuilding(selectedBuildingId) : null

  const closeScanner = () => {
    scanner.stop()
    scanner.clearError()
    setIsScannerOpen(false)
  }

  const changeLanguage = (language: 'en-US' | 'fr-CA') => {
    void i18n.changeLanguage(language)
  }

  const openAddContainer = () => {
    setBarcode('')
    setIsAddModalOpen(true)
  }

  const visibleContainers = useMemo(() => containers.filter((container) => {
    const query = search.trim().toLowerCase()
    const building = buildingsById.get(container.buildingId)
    const matchesSearch = !query ||
      container.name.toLowerCase().includes(query) ||
      container.location.toLowerCase().includes(query) ||
      building?.name.toLowerCase().includes(query) ||
      building?.type.toLowerCase().includes(query) ||
      building?.address.toLowerCase().includes(query) ||
      container.warehouseRow?.toLowerCase().includes(query) ||
      container.inventoryItems.some((item) =>
        item.name.toLowerCase().includes(query) ||
        item.description?.toLowerCase().includes(query) ||
        item.barcode?.toLowerCase().includes(query) ||
        item.expirationDate?.includes(query)
      )
    const matchesBuilding = activeNav !== 'Locations' || !selectedBuildingId || container.buildingId === selectedBuildingId
    return matchesSearch && matchesBuilding
  }), [containers, buildingsById, search, activeNav, selectedBuildingId])

  const displayedContainers = activeNav === 'Favorites'
    ? visibleContainers.filter((container) => favoriteContainerIds.includes(container.id))
    : visibleContainers

  const toggleContainerFavorite = (container: Container) => {
    setFavoriteContainerIds((current) => current.includes(container.id)
      ? current.filter((id) => id !== container.id)
      : [...current, container.id]
    )
  }

  const allInventoryItems = useMemo(() => containers.flatMap((container) =>
    container.inventoryItems.map((item) => ({ item, container, building: getBuilding(container.buildingId) }))
  ), [containers, getBuilding])

  const addContainer = (draft: ContainerDraft) => {
    const itemId = Date.now()
    setContainers((current) => [...current, {
      id: itemId,
      name: draft.name,
      location: draft.location,
      count: draft.count,
      type: draft.type,
      buildingId: draft.buildingId,
      warehouseRow: getBuilding(draft.buildingId).type === 'Warehouse' ? draft.warehouseRow : undefined,
      color: 'yellow',
      inventoryItems: [{
        id: itemId,
        name: draft.name,
        quantity: draft.count,
      }],
    }])
    setBarcode('')
    setIsAddModalOpen(false)
  }

  const saveEditedItem = (updatedItem: InventoryItem) => {
    if (!selectedContainer) return

    const updatedContainer: Container = {
      ...selectedContainer,
      inventoryItems: selectedContainer.inventoryItems.map((item) =>
        item.id === updatedItem.id ? updatedItem : item
      ),
      count: selectedContainer.inventoryItems.reduce((total, item) =>
        total + (item.id === updatedItem.id ? updatedItem.quantity : item.quantity), 0
      ),
    }

    setSelectedContainer(updatedContainer)
    setContainers((current) => current.map((container) =>
      container.id === updatedContainer.id ? updatedContainer : container
    ))
    setEditingItem(null)
  }

  const updateSelectedContainer = (updateItems: (current: InventoryItem[]) => InventoryItem[]) => {
    if (!selectedContainer) return

    const inventoryItems = updateItems(selectedContainer.inventoryItems)
    const updatedContainer = {
      ...selectedContainer,
      inventoryItems,
      count: inventoryItems.reduce((total, item) => total + item.quantity, 0),
    }

    setSelectedContainer(updatedContainer)
    setContainers((current) => current.map((container) =>
      container.id === updatedContainer.id ? updatedContainer : container
    ))
  }

  const addInventoryItem = (item: InventoryItem) => {
    updateSelectedContainer((current) => [...current, item])
    setBarcode('')
    setIsAddInventoryItemOpen(false)
  }

  const openAddInventoryItem = () => {
    setBarcode('')
    setIsAddInventoryItemOpen(true)
  }

  const removeInventoryItem = (itemToRemove: InventoryItem) => {
    updateSelectedContainer((current) => current.filter((item) => item.id !== itemToRemove.id))
  }

  const navigateTo = (page: string) => {
    setActiveNav(page)
    setSelectedBuildingId(null)
  }

  const toggleUpdates = () => {
    setUpdatesEnabled((current) => {
      const next = !current
      localStorage.setItem('inventorys-updates-enabled', String(next))
      return next
    })
  }

  const navigateToItemLocation = (container: Container, building: Building) => {
    setActiveNav('Locations')
    setSelectedBuildingId(building.id)
    setSelectedContainer(container)
  }

  const addBuilding = (draft: BuildingDraft) => {
    setBuildings((current) => [...current, { ...draft, id: `building-${Date.now()}` }])
    setIsAddBuildingOpen(false)
  }

  const saveContainerTitle = (name: string) => {
    if (!editingContainer) return
    const updatedContainer = { ...editingContainer, name }
    setContainers((current) => current.map((container) =>
      container.id === editingContainer.id ? updatedContainer : container
    ))
    setSelectedContainer((current) =>
      current?.id === editingContainer.id ? updatedContainer : current
    )
    setEditingContainer(null)
  }

  const saveBuildingDetails = (draft: BuildingDraft) => {
    if (!editingBuilding) return
    setBuildings((current) => current.map((building) =>
      building.id === editingBuilding.id ? { ...building, ...draft } : building
    ))
    setEditingBuilding(null)
  }

  const isLocationList = activeNav === 'Locations' && !selectedBuilding
  const isLocationDetail = activeNav === 'Locations' && selectedBuilding !== null
  const pageTitle = isLocationDetail && selectedBuilding
    ? selectedBuilding.name
    : activeNav === 'All items' ? t('nav.allItems')
      : activeNav === 'Containers' ? t('nav.containers')
        : activeNav === 'Locations' ? t('nav.locations')
          : activeNav === 'Favorites' ? t('nav.favorites')
            : t('nav.settings')

  return (
    <div className="app-shell">
      <Sidebar
        activeNav={activeNav}
        itemCount={allInventoryItems.length}
        onNavigate={navigateTo}
      />

      <main className="main-content">
        <header className="topbar">
          <div className="search-wrap">
            <Icon name="search" size={19} />
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder={t('app.searchItems')} aria-label={t('app.searchItems')} />
          </div>
        </header>

        <div className="content">
          <div className="page-heading">
            <div>
              <p className="eyebrow">{activeNav === 'Settings' ? t('app.settings') : isLocationDetail && selectedBuilding ? t('app.locationCategory', { type: t(`type.${selectedBuilding.type.toLowerCase()}`).toUpperCase() }) : t('app.myInventory')}</p>
              <h1>{pageTitle}</h1>
              {isLocationDetail && selectedBuilding && <p className="building-subtitle">{t(`type.${selectedBuilding.type.toLowerCase()}`)} · {t('app.buildingContainers', { count: visibleContainers.length })}</p>}
              {isLocationDetail && selectedBuilding && (
                <p className="building-address-heading">{selectedBuilding.address || t('app.addressNotSet')}</p>
              )}
            </div>
            {isLocationList && (
              <button className="add-button" onClick={() => setIsAddBuildingOpen(true)}>
                <Icon name="plus" size={18} /><span>{t('app.addBuilding')}</span>
              </button>
            )}
            {activeNav === 'Containers' && (
              <button type="button" className="add-button" aria-label={t('app.addContainer')} onClick={openAddContainer}>
                <Icon name="plus" size={18} /><span>{t('app.addContainer')}</span>
              </button>
            )}
            {isLocationDetail && selectedBuilding && (
              <div className="view-actions">
                <button type="button" className="add-button" aria-label={t('app.addContainer')} onClick={openAddContainer}>
                  <Icon name="plus" size={18} /><span>{t('app.addContainer')}</span>
                </button>
                <button
                  type="button"
                  className="edit-icon-button"
                  aria-label={t('building.edit', { name: selectedBuilding.name })}
                  title={t('app.editLocation')}
                  onClick={() => setEditingBuilding(selectedBuilding)}
                >
                  <Icon name="pencil" size={16} />
                </button>
              </div>
            )}
          </div>

          {activeNav === 'Settings' ? (
            <section className="settings-panel" aria-label={t('app.configuration')}>
              <div className="settings-section-heading">
                <p className="eyebrow">{t('app.configuration')}</p>
                <h2>{t('settings.updates')}</h2>
              </div>
              <div className="settings-row">
                <div>
                  <b>{t('settings.automaticUpdates')}</b>
                  <p>{t('settings.automaticUpdatesDescription')}</p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={updatesEnabled}
                  aria-label={t('settings.automaticUpdates')}
                  className={updatesEnabled ? 'settings-switch active' : 'settings-switch'}
                  onClick={toggleUpdates}
                >
                  <span />
                </button>
              </div>
              <div className="settings-row">
                <div>
                  <b>{t('settings.language')}</b>
                  <p>{t('settings.languageDescription')}</p>
                </div>
                <select
                  className="language-select"
                  value={i18n.language}
                  aria-label={t('settings.language')}
                  onChange={(event) => {
                    const language = event.target.value
                    if (language === 'en-US' || language === 'fr-CA') changeLanguage(language)
                  }}
                >
                  <option value="en-US">English (US)</option>
                  <option value="fr-CA">Français (Canada)</option>
                </select>
              </div>
            </section>
          ) : activeNav === 'All items' ? (
            <AllItemsView
              items={allInventoryItems}
              searchQuery={search}
              onNavigateToItem={navigateToItemLocation}
            />
          ) : isLocationList ? (
            <BuildingsView
              buildings={buildings}
              containers={containers}
              searchQuery={search}
              onOpenBuilding={(building) => setSelectedBuildingId(building.id)}
              onEditBuilding={setEditingBuilding}
            />
          ) : (
            <>
              {isLocationDetail && (
                <button className="back-to-locations" onClick={() => setSelectedBuildingId(null)}>
                  <Icon name="map" size={15} /> {t('app.allBuildings')}
                </button>
              )}
              <ContainerGrid
                containers={displayedContainers}
                onOpen={setSelectedContainer}
                onEdit={setEditingContainer}
                favoriteContainerIds={favoriteContainerIds}
                onToggleFavorite={toggleContainerFavorite}
                searchQuery={search.trim()}
                getBuilding={getBuilding}
                isFavoritesView={activeNav === 'Favorites'}
              />
            </>
          )}
        </div>
      </main>

      {isAddModalOpen && (
        <AddContainerModal
          buildings={buildings}
          defaultBuildingId={selectedBuilding?.id}
          onClose={() => { setBarcode(''); setIsAddModalOpen(false) }}
          onAdd={addContainer}
        />
      )}

      {isAddBuildingOpen && (
        <AddBuildingModal onClose={() => setIsAddBuildingOpen(false)} onAdd={addBuilding} />
      )}

      {editingBuilding && (
        <EditBuildingModal
          building={editingBuilding}
          onClose={() => setEditingBuilding(null)}
          onSave={saveBuildingDetails}
        />
      )}

      {editingContainer && (
        <EditContainerModal
          container={editingContainer}
          onClose={() => setEditingContainer(null)}
          onSave={saveContainerTitle}
        />
      )}

      {isScannerOpen && (
        <BarcodeScannerModal videoRef={scanner.videoRef} error={scanner.error} onClose={closeScanner} />
      )}

      {selectedContainer && (
        <ContainerDetailModal
          container={selectedContainer}
          building={getBuilding(selectedContainer.buildingId)}
          onClose={() => setSelectedContainer(null)}
          onEditItem={setEditingItem}
          onAddItem={openAddInventoryItem}
          onRemoveItem={removeInventoryItem}
        />
      )}

      {isAddInventoryItemOpen && selectedContainer && (
        <AddInventoryItemModal
          container={selectedContainer}
          barcode={barcode}
          onBarcodeChange={setBarcode}
          onClose={() => { setBarcode(''); setIsAddInventoryItemOpen(false) }}
          onScan={() => setIsScannerOpen(true)}
          onAdd={addInventoryItem}
        />
      )}

      {editingItem && selectedContainer && (
        <EditItemModal
          item={editingItem}
          onClose={() => setEditingItem(null)}
          onSave={saveEditedItem}
        />
      )}

      {import.meta.env.DEV && isFeatureFlagPanelOpen && (
        <FeatureFlagPanel
          onClose={() => setIsFeatureFlagPanelOpen(false)}
          serverFlags={serverFlags}
          overrides={featureFlagOverrides}
          onOverride={(name, enabled) => setFeatureFlagOverrides((current) => ({ ...current, [name]: enabled }))}
          onResetOverride={(name) => setFeatureFlagOverrides((current) => {
            const next = { ...current }
            delete next[name]
            return next
          })}
        />
      )}
    </div>
  )
}

export default App
