import MapView, { Marker } from '../components/Map'
import React, { useRef } from 'react'
import { StyleSheet, Text, Platform } from 'react-native'
import { NINER_GREEN, GOLD, WHITE, NEAR_BLACK, SOFT_GRAY, INACTIVE_GRAY } from '../lib/theme'
import { ALL_CAMPUS_POIS, POI_CATEGORIES, POICategory } from '../lib/campus-data'
import { useMapStore } from '../lib/map-store'

// Category icon text for native markers
const CATEGORY_ICONS: Record<POICategory, string> = {
  dining: '🍽️',
  parking: '🅿️',
  bus: '🚌',
  bluelight: '📞',
  study: '📚',
  restroom: '🚻',
  ev: '🔌',
  bike: '🚲',
}

export default function CampusMapNative({
  centerLat,
  centerLng,
  zoom = 16,
  onBuildingPress,
}: {
  centerLat: number
  centerLng: number
  zoom?: number
  onBuildingPress?: (poi: any) => void
}) {
  const { visibleCategories, selectedPoi, setSelectedPoi, fitToPoi } = useMapStore()

  // Filter POIs by visible categories
  const visiblePois = ALL_CAMPUS_POIS.filter((poi) => visibleCategories[poi.category])

  // Calculate region delta from zoom level for initialRegion
  const latitudeDelta = 360 / Math.pow(2, zoom / 2.5)
  const longitudeDelta = latitudeDelta / Math.cos((centerLat * Math.PI) / 180)

  // Auto-fit to selected POI
  const selectedPoiRef = useRef(selectedPoi)
  if (selectedPoi && (!selectedPoiRef.current || selectedPoiRef.current.id !== selectedPoi.id)) {
    fitToPoi(selectedPoi)
    selectedPoiRef.current = selectedPoi
  }

  const handleMarkerPress = (poi: typeof ALL_CAMPUS_POIS[number]) => {
    setSelectedPoi(poi)
    onBuildingPress?.(poi)
  }

  return (
    <MapView
      style={styles.map}
      initialRegion={{
        latitude: centerLat,
        longitude: centerLng,
        latitudeDelta,
        longitudeDelta,
      }}
      loadingEnabled={true}
      mapType="standard"
      showsUserLocation={true}
      followsUserLocation={false}
    >
      {visiblePois.map((poi) => {
        const isSelected = selectedPoi?.id === poi.id
        return (
          <Marker
            key={poi.id}
            coordinate={{ latitude: poi.lat, longitude: poi.lng }}
            title={poi.name}
            description={poi.details || poi.category}
            pinColor={isSelected ? NINER_GREEN : POI_CATEGORIES[poi.category].color}
            onPress={() => handleMarkerPress(poi)}
          />
        )
      })}

      {/* Center marker - current location */}
      <Marker
        coordinate={{ latitude: centerLat, longitude: centerLng }}
        title="Campus Center"
        description="UNC Charlotte"
        pinColor="blue"
      />
    </MapView>
  )
}

const styles = StyleSheet.create({
  map: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  calloutTitle: {
    color: NEAR_BLACK,
    fontSize: 14,
    fontWeight: '700',
  },
  calloutAbbrev: {
    color: GOLD,
    fontSize: 12,
    fontWeight: '600',
    marginTop: 2,
  },
})
