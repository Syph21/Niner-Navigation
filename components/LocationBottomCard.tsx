import React, { useCallback } from 'react'
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  PanResponder,
  Platform,
} from 'react-native'
import { NINER_GREEN, GOLD, WHITE, NEAR_BLACK, SOFT_GRAY, INACTIVE_GRAY, DEEP_GREEN_DARK, borderRadius, spacing, fontScale } from '../lib/theme'
import { CampusPOI } from '../lib/campus-data'
import { useMapStore } from '../lib/map-store'

type LocationBottomCardProps = {
  onBuildingPress?: (poi: CampusPOI) => void
}

const CARD_HANDLE_HEIGHT = 28
const CARD_COLLAPSED_HEIGHT = 96
const CARD_EXPANDED_HEIGHT = 260

export function LocationBottomCard({ onBuildingPress }: LocationBottomCardProps) {
  const { selectedPoi, setSelectedPoi } = useMapStore()

  const panResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onPanResponderMove: (_, gestureState) => {},
    onPanResponderRelease: () => {},
  })

  const handleClose = useCallback(() => {
    setSelectedPoi(null)
  }, [setSelectedPoi])

  const handleDirections = useCallback(() => {
    if (!selectedPoi) return
    const url = Platform.select({
      ios: `https://maps.apple.com/?daddr=${selectedPoi.lat},${selectedPoi.lng}&directionsmode=driving`,
      android: `https://www.google.com/maps/dir/?api=1&destination=${selectedPoi.lat},${selectedPoi.lng}&travelmode=driving`,
      default: `https://www.openstreetmap.org/#map=17/${selectedPoi.lat}/${selectedPoi.lng}`,
    })
    if (Platform.OS !== 'web') {
      Linking.openURL(url).catch(() => {})
    } else {
      window.open(url, '_blank')
    }
  }, [selectedPoi])

  if (!selectedPoi) return null

  return (
    <View style={styles.container} {...panResponder.panHandlers}>
      <View style={styles.handle} />

      <View style={styles.card}>
        <View style={styles.headerRow}>
          <Text style={styles.title}>{selectedPoi.name}</Text>
          {selectedPoi.abbreviation && (
            <Text style={styles.abbrev}>{selectedPoi.abbreviation}</Text>
          )}
          <TouchableOpacity style={styles.closeButton} onPress={handleClose} accessibilityLabel="Close">
            <Text style={styles.closeText}>×</Text>
          </TouchableOpacity>
        </View>

        {selectedPoi.address && (
          <View style={styles.addressRow}>
            <Text style={styles.addressIcon}>📍</Text>
            <Text style={styles.addressText}>{selectedPoi.address}</Text>
          </View>
        )}

        {selectedPoi.details && (
          <View style={styles.detailsRow}>
            <Text style={styles.detailsLabel}>About</Text>
            <Text style={styles.detailsText}>{selectedPoi.details}</Text>
          </View>
        )}

        <View style={styles.actions}>
          <TouchableOpacity
            style={[styles.actionButton, styles.actionDirections]}
            onPress={handleDirections}
            accessibilityLabel="Get directions"
          >
            <Text style={styles.actionText}>Get Directions</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionButton, styles.actionBuilding]}
            onPress={() => onBuildingPress?.(selectedPoi)}
            accessibilityLabel="View building details"
          >
            <Text style={styles.actionText}>Building Details</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  )
}

import { Linking } from 'react-native'

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'transparent',
    alignItems: 'center',
    paddingBottom: Platform.OS === 'ios' ? 34 : 4,
    zIndex: 100,
  },
  handle: {
    width: 36,
    height: 5,
    backgroundColor: '#CCCCCC',
    borderRadius: 3,
    marginBottom: 10,
  },
  card: {
    width: '100%',
    maxHeight: 260,
    backgroundColor: WHITE,
    borderTopLeftRadius: borderRadius.xl,
    borderTopRightRadius: borderRadius.xl,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    paddingBottom: spacing.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0, 80, 53, 0.1)',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
  },
  title: {
    fontSize: fontScale.lg,
    fontWeight: '800',
    color: NEAR_BLACK,
    flex: 1,
  },
  abbrev: {
    fontSize: fontScale.md,
    fontWeight: '700',
    color: NINER_GREEN,
    marginTop: 2,
  },
  closeButton: {
    padding: 6,
  },
  closeText: {
    color: INACTIVE_GRAY,
    fontSize: fontScale.lg,
    fontWeight: '700',
    lineHeight: fontScale.lg,
  },
  addressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  addressIcon: {
    fontSize: fontScale.md,
    color: GOLD,
    marginRight: spacing.xs,
  },
  addressText: {
    fontSize: fontScale.sm,
    color: NEAR_BLACK,
    fontWeight: '500',
  },
  detailsRow: {
    marginBottom: spacing.md,
  },
  detailsLabel: {
    fontSize: fontScale.sm,
    fontWeight: '600',
    color: INACTIVE_GRAY,
    marginBottom: spacing.xs,
  },
  detailsText: {
    fontSize: fontScale.md,
    color: NEAR_BLACK,
    lineHeight: fontScale.md + 4,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.lg,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 44,
    borderRadius: borderRadius.md,
    backgroundColor: NINER_GREEN,
    borderWidth: 1,
    borderColor: NINER_GREEN,
  },
  actionDirections: {
    backgroundColor: GOLD,
    borderColor: GOLD,
  },
  actionBuilding: {
    backgroundColor: NINER_GREEN,
    borderColor: NINER_GREEN,
  },
  actionText: {
    color: '#00341F',
    fontSize: fontScale.sm,
    fontWeight: '700',
  },
})