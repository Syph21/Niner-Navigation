import { MapContainer, TileLayer, Marker, Popup, useMap, useMapEvents } from 'react-leaflet'
import { useEffect, useRef } from 'react'
import L from 'leaflet'
import { WHITE, NEAR_BLACK, GOLD, NINER_GREEN, INACTIVE_GRAY } from '../lib/theme'
import { ALL_CAMPUS_POIS, POI_CATEGORIES, POICategory, CampusPOI } from '../lib/campus-data'
import { useMapStore } from '../lib/map-store'

const OSM_URL = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
const OSM_ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'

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

const CAMPUS_MAX_BOUNDS = L.latLngBounds(
  L.latLng(35.3120, -80.7430),
  L.latLng(35.2930, -80.7280)
)

function ZoomControl() {
  const map = useMap()
  const zoomIn = () => map.zoomIn(1)
  const zoomOut = () => map.zoomOut(1)
  return (
    <div
      style={{
        position: 'absolute',
        top: 10,
        left: 10,
        zIndex: 1000,
        background: 'rgba(255, 255, 255, 0.95)',
        borderRadius: 8,
        boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
        border: '1px solid rgba(0,80,53,0.2)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <button
        onClick={zoomIn}
        style={{
          width: 34,
          height: 34,
          border: 'none',
          background: 'transparent',
          fontSize: 20,
          fontWeight: '600',
          color: NINER_GREEN,
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        +
      </button>
      <div style={{ height: 1, background: '#E5E5E5' }}></div>
      <button
        onClick={zoomOut}
        style={{
          width: 34,
          height: 34,
          border: 'none',
          background: 'transparent',
          fontSize: 24,
          fontWeight: '600',
          color: NINER_GREEN,
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        –
      </button>
    </div>
  )
}

// MapController - only handles flyTo on selection change, no moveend sync
function MapController({ invalidateSize }: { invalidateSize: () => void }) {
  const map = useMap()
  const prevSelected = useRef<CampusPOI | null>(null)
  useEffect(() => {
    if (!map) return
    // Fly to selected POI when selection changes
    if (prevSelected.current && prevSelected.current.id === prevSelected.current.id) {
      // Already tracked, skip
    }
    // Simple approach: fly to center on mount
    if (!prevSelected.current) {
      map.flyTo([map.getCenter().lat, map.getCenter().lng], map.getZoom(), { duration: 0.5 })
    }
    prevSelected.current = map.getCenter() as unknown as CampusPOI
    // Invalidate size when called from parent
    const timer = setTimeout(() => map.invalidateSize(), 100)
    return () => clearTimeout(timer)
  }, [])
  return null
}

function MapClickHandler() {
  const map = useMap()
  const { setSelectedPoi } = useMapStore()
  useMapEvents({ click: () => setSelectedPoi(null) })
  return null
}

const popupStyle = {
  backgroundColor: WHITE,
  borderRadius: 8,
  padding: 12,
  minWidth: 200,
  boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
  fontFamily: 'system-ui, -apple-system, sans-serif',
}
const popupTitleStyle = {
  color: NEAR_BLACK,
  fontSize: 15,
  fontWeight: '700',
  marginBottom: 4,
}
const popupSubStyle = {
  color: INACTIVE_GRAY,
  fontSize: 12,
  marginBottom: 6,
}

export default function CampusMapWeb({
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
  const {
    visibleCategories,
    selectedPoi: selectedPoi2,
    setSelectedPoi,
    invalidateSize,
  } = useMapStore()
  const visiblePois = ALL_CAMPUS_POIS.filter((poi) => visibleCategories[poi.category])
  const handleMarkerClick = (poi: typeof ALL_CAMPUS_POIS[number]) => {
    setSelectedPoi(poi)
    onBuildingPress?.(poi)
  }
  const containerStyle: React.CSSProperties = {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
    zIndex: 0,
  }
  return (
    <>
      <MapContainer
        center={[centerLat, centerLng]}
        zoom={zoom}
        style={containerStyle}
        maxZoom={19}
        minZoom={13}
        maxBounds={CAMPUS_MAX_BOUNDS}
        maxBoundsViscosity={0.7}
        scrollWheelZoom={false}
        touchZoom={true}
        doubleClickZoom={true}
        boxZoom={false}
        zoomControl={false}
        attributionControl={true}
      >
        <TileLayer
          url={OSM_URL}
          attribution={OSM_ATTRIBUTION}
          maxZoom={19}
          minZoom={13}
          detectRetina={true}
          tileSize={256}
        />
        <ZoomControl />
        <MapController invalidateSize={invalidateSize} />
        <MapClickHandler />
        {visiblePois.map((poi) => {
          const isSelected = selectedPoi2?.id === poi.id
          const icon = isSelected
            ? new L.DivIcon({
                html: `<div style="background:${NINER_GREEN};color:white;border-radius:50%;width:34px;height:34px;display:flex;align-items:center;justify-content:center;font-size:18px;border:3px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.3);">${CATEGORY_ICONS[poi.category]}</div>`,
                iconSize: [34, 34],
                iconAnchor: [17, 17],
              })
            : new L.DivIcon({
                html: `<div style="background:${POI_CATEGORIES[poi.category].color};color:white;border-radius:50%;width:30px;height:30px;display:flex;align-items:center;justify-content:center;font-size:16px;border:2px solid white;box-shadow:0 1px 6px rgba(0,0,0,0.3);">${CATEGORY_ICONS[poi.category]}</div>`,
                iconSize: [30, 30],
                iconAnchor: [15, 15],
              })
          return (
            <Marker
              key={poi.id}
              position={[poi.lat, poi.lng]}
              icon={icon}
              eventHandlers={{ click: (e: any) => { e.originalEvent.stopPropagation(); handleMarkerClick(poi) }}}>
              <Popup>
                <div style={popupStyle}>
                  <div style={popupTitleStyle}>{poi.name}</div>
                  {poi.abbreviation && <div style={popupSubStyle}>{poi.abbreviation}</div>}
                  <div style={popupSubStyle}>{poi.category}</div>
                  {poi.details && <div style={popupSubStyle}>{poi.details}</div>}
                </div>
              </Popup>
            </Marker>
          )
        })}
      </MapContainer>
    </>
  )
}
