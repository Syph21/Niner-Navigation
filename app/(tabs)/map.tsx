import React, { useCallback, useEffect } from 'react'
import {
  View,
  Text,
  StyleSheet,
  Platform,
  Dimensions,
  SafeAreaView,
} from 'react-native'
import { useRouter } from 'expo-router'
import {
  NINER_GREEN,
  GOLD,
  WHITE,
  NEAR_BLACK,
  DEEP_GREEN_DARK,
  SOFT_GRAY,
  borderRadius,
  spacing,
  fontScale,
} from '../../lib/theme'
import { UNC_CHARLOTTE_CENTER, DEFAULT_ZOOM, ALL_CAMPUS_POIS } from '../../lib/campus-data'
import { useMapStore } from '../../lib/map-store'
import CampusMap from '../../components/CampusMap'
import { MapSearchBar } from '../../components/MapSearchBar'
import { QuickAccessPanel } from '../../components/QuickAccessPanel'
import { LocationBottomCard } from '../../components/LocationBottomCard'

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window')

export default function MapScreen() {
  const router = useRouter()

  const {
    centerLat,
    centerLng,
    zoom,
    selectedPoi,
    searchQuery,
    setSearchQuery,
  } = useMapStore()

  const openBuilding = useCallback(
    (poi: { id: string }) => {
      router.push(`/building-detail/${poi.id}`)
    },
    [router]
  )

  const handlePoiSelect = useCallback(
    (poi: typeof ALL_CAMPUS_POIS[number]) => {
      openBuilding(poi)
    },
    [openBuilding]
  )

  const handleClearSearch = useCallback(() => {
    setSearchQuery('')
  }, [setSearchQuery])

  const isWeb = Platform.OS === 'web'

  return (
    <SafeAreaView style={styles.container}>
      {/* Map fills entire viewport */}
      <CampusMap
        centerLat={centerLat}
        centerLng={centerLng}
        zoom={zoom}
        onBuildingPress={handlePoiSelect}
      />

      {/* Floating search bar (top) */}
      <View style={styles.searchOverlay}>
        <MapSearchBar
          onPoiSelect={handlePoiSelect}
          onClear={handleClearSearch}
        />
      </View>

      {/* Quick Access panel (floating, above bottom card on native) */}
      {!isWeb && (
        <View style={styles.quickAccessOverlay}>
          <QuickAccessPanel onCategoryPress={() => {}} />
        </View>
      )}

      {/* Bottom location card (selected POI) */}
      {selectedPoi && (
        <LocationBottomCard onBuildingPress={handlePoiSelect} />
      )}

      {/* Web: Quick Access at bottom */}
      {isWeb && (
        <View style={styles.quickAccessWeb}>
          <QuickAccessPanel onCategoryPress={() => {}} />
        </View>
      )}
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: NINER_GREEN,
  },
  searchOverlay: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 44 : 8,
    left: 16,
    right: 16,
    zIndex: 200,
  },
  quickAccessOverlay: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 130 : 70,
    left: 0,
    right: 0,
    zIndex: 150,
  },
  quickAccessWeb: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 150,
  },
})
