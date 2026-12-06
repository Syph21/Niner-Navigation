import React, { useCallback } from 'react'
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from 'react-native'
import { NINER_GREEN, GOLD, WHITE, NEAR_BLACK, INACTIVE_GRAY, DEEP_GREEN_DARK, borderRadius, spacing, fontScale } from '../lib/theme'
import { POICategory, POI_CATEGORIES, ALL_CAMPUS_POIS } from '../lib/campus-data'
import { useMapStore } from '../lib/map-store'

type QuickAccessPanelProps = {
  onCategoryPress?: (category: POICategory) => void
}

export function QuickAccessPanel({ onCategoryPress }: QuickAccessPanelProps) {
  const { visibleCategories, toggleCategory } = useMapStore()

  const categories = Object.entries(POI_CATEGORIES) as [POICategory, { label: string; icon: string; color: string; count: number }][]

  const handleCategoryPress = useCallback((cat: POICategory) => {
    toggleCategory(cat)
    onCategoryPress?.(cat)
  }, [toggleCategory, onCategoryPress])

  const renderItem = ({ item }: { item: [POICategory, { label: string; icon: string; color: string; count: number }] }) => {
    const [cat, meta] = item
    const isVisible = visibleCategories[cat]
    const count = ALL_CAMPUS_POIS.filter((p) => p.category === cat).length

    return (
      <TouchableOpacity
        key={cat}
        style={[styles.chip, isVisible && styles.chipActive]}
        onPress={() => handleCategoryPress(cat)}
        accessibilityLabel={`${meta.label}: ${count} locations, ${isVisible ? 'visible' : 'hidden'}`}
      >
        <Text style={[styles.chipIcon, { color: isVisible ? meta.color : '#CCCCCC' }]}>{meta.icon}</Text>
        <Text style={[styles.chipLabel, { color: isVisible ? NEAR_BLACK : INACTIVE_GRAY }]}>
          {meta.label}
        </Text>
        <Text style={[styles.chipCount, { color: isVisible ? meta.color : INACTIVE_GRAY }]}>
          {count}
        </Text>
      </TouchableOpacity>
    )
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Quick Access</Text>
      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={categories}
        renderItem={renderItem}
        keyExtractor={(item) => item[0]}
        contentContainerStyle={styles.listContent}
        style={{ flex: 0 }}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: WHITE,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0, 80, 53, 0.1)',
  },
  title: {
    fontSize: fontScale.md,
    fontWeight: '700',
    color: NEAR_BLACK,
    marginBottom: spacing.sm,
    paddingLeft: 2,
  },
  listContent: {
    paddingLeft: 4,
    paddingRight: 4,
    gap: spacing.sm,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    minWidth: 110,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  chipActive: {
    backgroundColor: 'rgba(0, 80, 53, 0.08)',
    borderColor: 'rgba(0, 80, 53, 0.2)',
  },
  chipIcon: {
    fontSize: fontScale.md,
    marginRight: spacing.xs,
  },
  chipLabel: {
    fontSize: fontScale.sm,
    fontWeight: '600',
    flex: 1,
  },
  chipCount: {
    fontSize: fontScale.xs,
    fontWeight: '700',
    marginLeft: spacing.xs,
  },
})