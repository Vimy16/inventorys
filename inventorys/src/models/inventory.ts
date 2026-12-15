export type ContainerColor = 'yellow' | 'blue' | 'pink' | 'green' | 'purple'
export type ContainerType = 'Box' | 'Drawer' | 'Shelf' | 'Bag' | 'Fridge'
export type BuildingType = 'House' | 'Warehouse' | 'Garage'

export type Building = {
  id: string
  name: string
  type: BuildingType
  address: string
}

export type InventoryItem = {
  id: number
  name: string
  description?: string
  quantity: number
  barcode?: string
  expirationDate?: string
}

export type Container = {
  id: number
  name: string
  location: string
  count: number
  color: ContainerColor
  type: ContainerType
  buildingId: string
  warehouseRow?: string
  inventoryItems: InventoryItem[]
}

export type ContainerDraft = {
  name: string
  location: string
  count: number
  type: ContainerType
  buildingId: string
  warehouseRow?: string
}

export type BuildingDraft = Pick<Building, 'name' | 'type' | 'address'>

export type DetectedBarcode = { rawValue: string }
export type BarcodeDetectorInstance = { detect(source: CanvasImageSource): Promise<DetectedBarcode[]> }
export type BarcodeDetectorConstructor = new (options: { formats: string[] }) => BarcodeDetectorInstance

declare global {
  interface Window {
    BarcodeDetector?: BarcodeDetectorConstructor
  }
}
