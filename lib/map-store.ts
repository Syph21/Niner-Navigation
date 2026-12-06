import { create } from 'zustand'
import { CampusPOI, POICategory } from './campus-data'

interface MapState {
  // Selected location
  selectedPoi: CampusPOI | null
  setSelectedPoi: (poi: CampusPOI | null) => void

  // Search
  searchQuery: string
  setSearchQuery: (q: string) => void
  searchResults: CampusPOI[]
  setSearchResults: (results: CampusPOI[]) => void
  isSearching: boolean
  setIsSearching: (v: boolean) => void

  // Layer visibility
  visibleCategories: Record<POICategory, boolean>
  toggleCategory: (cat: POICategory) => void
  setCategoryVisibility: (cat: POICategory, visible: boolean) => void
  showAllCategories: () => void
  hideAllCategories: () => void

  // Map view
  centerLat: number
  centerLng: number
  zoom: number
  mapReady: boolean
  setMapView: (lat: number, lng: number, zoom: number) => void
  fitToPoi: (poi: CampusPOI) => void
  invalidateSize: () => void
}

const DEFAULT_CATEGORY_VISIBILITY: Record<POICategory, boolean> = {
  dining: true,
  parking: true,
  bus: true,
  bluelight: true,
  study: true,
  restroom: true,
  ev: true,
  bike: true,
}

export const useMapStore = create<MapState>((set) => ({
  selectedPoi: null,
  setSelectedPoi: (poi) => set({ selectedPoi: poi }),

  searchQuery: '',
  setSearchQuery: (q) => set({ searchQuery: q }),
  searchResults: [],
  setSearchResults: (results) => set({ searchResults: results }),
  isSearching: false,
  setIsSearching: (v) => set({ isSearching: v }),

  visibleCategories: DEFAULT_CATEGORY_VISIBILITY,
  toggleCategory: (cat) =>
    set((state) => ({
      visibleCategories: { ...state.visibleCategories, [cat]: !state.visibleCategories[cat] },
    })),
  setCategoryVisibility: (cat, visible) =>
    set((state) => ({
      visibleCategories: { ...state.visibleCategories, [cat]: visible },
    })),
  showAllCategories: () =>
    set({ visibleCategories: { ...DEFAULT_CATEGORY_VISIBILITY } }),
  hideAllCategories: () =>
    set({ visibleCategories: { ...DEFAULT_CATEGORY_VISIBILITY, ...Object.fromEntries(Object.keys(DEFAULT_CATEGORY_VISIBILITY).map((k) => [k, false])) } }),

  centerLat: 35.3071,
  centerLng: -80.7352,
  zoom: 16,
  mapReady: false,
  setMapView: (lat, lng, z) => set({ centerLat: lat, centerLng: lng, zoom: z }),
  fitToPoi: (poi) => set({ centerLat: poi.lat, centerLng: poi.lng, zoom: 17 }),
  invalidateSize: () => set((state) => ({ mapReady: !state.mapReady })),
}))