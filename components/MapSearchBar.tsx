import React, { useCallback, useState } from 'react'
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Platform,
} from 'react-native'
import { NINER_GREEN, GOLD, WHITE, NEAR_BLACK, SOFT_GRAY, INACTIVE_GRAY } from '../lib/theme'
import { searchPOIs, CampusPOI } from '../lib/campus-data'
import { useMapStore } from '../lib/map-store'

type MapSearchBarProps = {
  onPoiSelect?: (poi: CampusPOI) => void
  onClear?: () => void
}

export function MapSearchBar({ onPoiSelect, onClear }: MapSearchBarProps) {
  const [localQuery, setLocalQuery] = useState('')
  const [showResults, setShowResults] = useState(false)
  const {
    searchQuery,
    setSearchQuery,
    setSearchResults,
    setIsSearching,
    selectedPoi,
    searchResults,
  } = useMapStore()

  const handleChangeText = useCallback((text: string) => {
    setLocalQuery(text)
    setSearchQuery(text)
    if (text.trim().length > 0) {
      const results = searchPOIs(text)
      setSearchResults(results)
      setShowResults(true)
    } else {
      setSearchResults([])
      setShowResults(false)
    }
  }, [setSearchQuery, setSearchResults, setIsSearching])

  const handlePoiPress = useCallback((poi: CampusPOI) => {
    setLocalQuery(poi.name)
    setSearchResults([])
    setShowResults(false)
    setIsSearching(false)
    onPoiSelect?.(poi)
  }, [onPoiSelect, setLocalQuery, setSearchResults, setShowResults, setIsSearching])

  const handleClear = useCallback(() => {
    setLocalQuery('')
    setSearchQuery('')
    setSearchResults([])
    setShowResults(false)
    setIsSearching(false)
    onClear?.()
  }, [setSearchQuery, setSearchResults, setShowResults, setIsSearching, onClear])

  return (
    <View style={styles.container}>
      <View style={styles.searchWrapper}>
        <TextInput
          style={styles.input}
          placeholder="Search buildings, abbreviations, or POIs..."
          value={localQuery}
          onChangeText={handleChangeText}
          onFocus={() => setShowResults(true)}
          onBlur={() => setTimeout(() => setShowResults(false), 150)}
          autoCorrect={false}
          spellCheck={false}
          autoCapitalize="none"
          placeholderTextColor={INACTIVE_GRAY}
        />
        {localQuery.length > 0 && (
          <TouchableOpacity style={styles.clearButton} onPress={handleClear} accessibilityLabel="Clear search">
            <Text style={styles.clearText}>×</Text>
          </TouchableOpacity>
        )}
      </View>

      {showResults && localQuery.length > 0 && (
        <ScrollView
          style={styles.resultsList}
          contentContainerStyle={styles.resultsContent}
          showsVerticalScrollIndicator={false}
        >
          {searchResults.length === 0 ? (
            <View style={styles.emptyResult}>
              <Text style={styles.emptyText}>No results found</Text>
            </View>
          ) : (
            searchResults.map((poi: CampusPOI) => (
              <TouchableOpacity
                key={poi.id}
                style={styles.resultItem}
                onPress={() => handlePoiPress(poi)}
              >
                <View style={styles.resultInfo}>
                  <Text style={styles.resultName}>{poi.name}</Text>
                  {poi.abbreviation && <Text style={styles.resultAbbrev}>{poi.abbreviation}</Text>}
                  <Text style={styles.resultCategory}>{poi.category}</Text>
                </View>
                {selectedPoi?.id === poi.id && (
                  <Text style={styles.resultSelected}>Selected</Text>
                )}
              </TouchableOpacity>
            ))
          )}
        </ScrollView>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 80, 53, 0.15)',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  searchWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: WHITE,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(0, 80, 53, 0.2)',
    height: 52,
    overflow: 'hidden',
  },
  input: {
    flex: 1,
    color: NEAR_BLACK,
    fontSize: 15,
    paddingHorizontal: 14,
    paddingVertical: 14,
    backgroundColor: 'transparent',
  },
  clearButton: {
    padding: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  clearText: {
    color: INACTIVE_GRAY,
    fontSize: 18,
    fontWeight: '700',
  },
  resultsList: {
    maxHeight: 260,
    marginTop: 4,
  },
  resultsContent: {
    paddingHorizontal: 4,
  },
  emptyResult: {
    padding: 16,
    alignItems: 'center',
  },
  emptyText: {
    color: INACTIVE_GRAY,
    fontSize: 14,
  },
  resultItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.05)',
    backgroundColor: WHITE,
  },
  resultInfo: {
    flex: 1,
  },
  resultName: {
    color: NEAR_BLACK,
    fontSize: 15,
    fontWeight: '600',
  },
  resultAbbrev: {
    color: GOLD,
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 6,
  },
  resultCategory: {
    color: INACTIVE_GRAY,
    fontSize: 12,
    marginTop: 2,
  },
  resultSelected: {
    color: NINER_GREEN,
    fontSize: 12,
    fontWeight: '700',
  },
})