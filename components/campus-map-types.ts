import type { CampusPOI, POICategory } from '../lib/campus-data'

export type CampusMapProps = {
  centerLat: number
  centerLng: number
  zoom?: number
  buildings?: CampusPOI[]
  onBuildingPress?: (poi: CampusPOI) => void
}

export type { CampusPOI, POICategory }
