import flagsmith, { FlagSource } from '@flagsmith/flagsmith'

export type FeatureFlags = ReturnType<typeof flagsmith.getAllFlags>

type Listener = () => void

let flagsSnapshot: FeatureFlags = {}
let initialization: Promise<void> | undefined
const listeners = new Set<Listener>()

const notifyListeners = () => {
  flagsSnapshot = flagsmith.getAllFlags()
  listeners.forEach((listener) => listener())
}

export const subscribeToFeatureFlags = (listener: Listener) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export const getFeatureFlagsSnapshot = () => flagsSnapshot

export const initializeFeatureFlags = () => {
  const environmentID = import.meta.env.VITE_FLAGSMITH_ENVIRONMENT_KEY
  if (!environmentID) return Promise.resolve()
  if (initialization) return initialization

  initialization = flagsmith.init({
    environmentID,
    api: import.meta.env.VITE_FLAGSMITH_API_URL || 'http://100.122.74.71:38764/api/v1/',
    cacheFlags: true,
    enableAnalytics: false,
    onChange: (_previousFlags, _params, loadingState) => {
      if (loadingState.source !== FlagSource.NONE) notifyListeners()
    },
  }).then(notifyListeners).catch((error: unknown) => {
    initialization = undefined
    throw error
  })

  return initialization
}

export const refreshFeatureFlags = async () => {
  await flagsmith.getFlags()
  notifyListeners()
  return flagsSnapshot
}
