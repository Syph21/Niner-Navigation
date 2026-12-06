/**
 * UNC Charlotte Campus POI Data Model
 *
 * Coordinates are approximate and centered around campus main area
 * (center: ~35.3071, -80.7352). Replace with real surveyed data as needed.
 */

export type POICategory =
  | 'dining'
  | 'parking'
  | 'bus'
  | 'bluelight'
  | 'study'
  | 'restroom'
  | 'ev'
  | 'bike'

export type CampusPOI = {
  id: string
  name: string
  abbreviation?: string | null
  category: POICategory
  lat: number
  lng: number
  address?: string | null
  details?: string | null
  polygon?: number[][]
}

export const POI_CATEGORIES: Record<
  POICategory,
  { label: string; icon: string; color: string; count: number }
> = {
  dining: { label: 'Dining', icon: '🍽️', color: '#E8A33D', count: 0 },
  parking: { label: 'Parking Decks', icon: '🅿️', color: '#C7A05E', count: 0 },
  bus: { label: 'Bus Stops', icon: '🚌', color: '#005035', count: 0 },
  bluelight: { label: 'Blue-Light Phones', icon: '📞', color: '#FF6B6B', count: 0 },
  study: { label: 'Study Spaces', icon: '📚', color: '#4CAF50', count: 0 },
  restroom: { label: 'Restrooms', icon: '🚻', color: '#888888', count: 0 },
  ev: { label: 'EV Charging', icon: '🔌', color: '#2196F3', count: 0 },
  bike: { label: 'Bike Racks', icon: '🚲', color: '#9C27B0', count: 0 },
}

export const CAMPUS_BUILDINGS: CampusPOI[] = [
  {
    id: 'bld-atkins',
    name: 'J. Murrey Atkins Library',
    abbreviation: 'Atkins',
    category: 'study',
    lat: 35.2971,
    lng: -80.7329,
    address: '9201 University City Blvd',
    details: 'Main library - 4 floors, study rooms, cafe',
  },
  {
    id: 'bld-fretwell',
    name: 'Fretwell Building',
    abbreviation: 'Fretwell',
    category: 'study',
    lat: 35.2978,
    lng: -80.7335,
    address: '9201 University City Blvd',
    details: 'Classrooms and faculty offices',
  },
  {
    id: 'bld-cone',
    name: 'Cone University Center',
    abbreviation: 'Cone',
    category: 'dining',
    lat: 35.2968,
    lng: -80.7338,
    address: '9201 University City Blvd',
    details: 'Student union, food court, bookstore',
  },
  {
    id: 'bld-belk',
    name: 'Belk Gym',
    abbreviation: 'Belk',
    category: 'study',
    lat: 35.2985,
    lng: -80.7341,
    address: '9201 University City Blvd',
    details: 'Recreation center, gym, pool',
  },
  {
    id: 'bld-woodward',
    name: 'Woodward Hall',
    abbreviation: 'Woodward',
    category: 'study',
    lat: 35.2982,
    lng: -80.7330,
    address: '9201 University City Blvd',
    details: 'Engineering and computer science',
  },
  {
    id: 'bld-colvard',
    name: 'Colvard Building',
    abbreviation: 'Colvard',
    category: 'study',
    lat: 35.2975,
    lng: -80.7333,
    address: '9201 University City Blvd',
    details: 'Classrooms and lecture halls',
  },
  {
    id: 'bld-cameron',
    name: 'Cameron Hall',
    abbreviation: 'Cameron',
    category: 'study',
    lat: 35.2991,
    lng: -80.7339,
    address: '9201 University City Blvd',
    details: 'Residence hall',
  },
  {
    id: 'bld-student-union',
    name: 'Student Union',
    abbreviation: 'SU',
    category: 'dining',
    lat: 35.2965,
    lng: -80.7335,
    address: '9201 University City Blvd',
    details: 'Dining, lounges, student org offices',
  },
  {
    id: 'bld-ice',
    name: 'ICE (Imaging & Computing)',
    abbreviation: 'ICE',
    category: 'study',
    lat: 35.2988,
    lng: -80.7330,
    address: '9201 University City Blvd',
    details: 'Computer labs, IT support',
  },
  {
    id: 'bld-macy',
    name: 'Macy Hall',
    abbreviation: 'Macy',
    category: 'study',
    lat: 35.2960,
    lng: -80.7345,
    address: '9201 University City Blvd',
    details: 'Residence hall',
  },
  {
    id: 'bld-burkholder',
    name: 'Burkholder Hall',
    abbreviation: 'Burkholder',
    category: 'study',
    lat: 35.2995,
    lng: -80.7348,
    address: '9201 University City Blvd',
    details: 'Residence hall',
  },
  {
    id: 'bld-cob',
    name: 'College of Business Building',
    abbreviation: 'COB',
    category: 'study',
    lat: 35.2970,
    lng: -80.7348,
    address: '9201 University City Blvd',
    details: 'Belk College of Business classrooms and offices',
  },
  {
    id: 'bld-egr',
    name: 'Duke Energy Hall / EPIC',
    abbreviation: 'EPIC',
    category: 'study',
    lat: 35.2992,
    lng: -80.7324,
    address: '9201 University City Blvd',
    details: 'Engineering and computer science research',
  },
  {
    id: 'bld-grigg',
    name: 'Grigg Hall',
    abbreviation: 'Grigg',
    category: 'study',
    lat: 35.2984,
    lng: -80.7328,
    address: '9201 University City Blvd',
    details: 'Engineering classrooms and labs',
  },
  {
    id: 'bld-robinson',
    name: 'Robinson Hall',
    abbreviation: 'Robinson',
    category: 'study',
    lat: 35.2962,
    lng: -80.7323,
    address: '9201 University City Blvd',
    details: 'Science and mathematics building',
  },
  {
    id: 'bld-belk-gym',
    name: 'Belk Gymnasium',
    abbreviation: 'Belk Gym',
    category: 'study',
    lat: 35.2985,
    lng: -80.7341,
    address: '9201 University City Blvd',
    details: 'Recreation center, gym, pool',
  },
  {
    id: 'bld-cafeteria',
    name: 'Crown Commons Dining Hall',
    abbreviation: 'Crown Commons',
    category: 'dining',
    lat: 35.2963,
    lng: -80.7332,
    address: '9201 University City Blvd',
    details: 'Main dining hall - all you can eat',
  },
  {
    id: 'bld-chick-fil-a',
    name: 'Chick-fil-A - Cone',
    abbreviation: 'CFA',
    category: 'dining',
    lat: 35.2968,
    lng: -80.7338,
    address: 'Cone University Center',
    details: 'Fast food dining in Cone Center',
  },
  {
    id: 'bld-panda-express',
    name: 'Panda Express - Cone',
    abbreviation: 'Panda',
    category: 'dining',
    lat: 35.2967,
    lng: -80.7339,
    address: 'Cone University Center',
    details: 'Asian cuisine in Cone Center',
  },
  {
    id: 'bld-starbucks',
    name: 'Starbucks - Atkins',
    abbreviation: 'Starbucks',
    category: 'dining',
    lat: 35.2971,
    lng: -80.7329,
    address: 'Atkins Library',
    details: 'Coffee shop inside Atkins Library',
  },
]

export const CAMPUS_PARKING: CampusPOI[] = [
  {
    id: 'park-cone',
    name: 'Cone Deck',
    abbreviation: 'Cone Deck',
    category: 'parking',
    lat: 35.2962,
    lng: -80.7342,
    address: 'Cone University Center',
    details: 'Visitor parking, hourly rates',
  },
  {
    id: 'park-student-union',
    name: 'Student Union Deck',
    abbreviation: 'SU Deck',
    category: 'parking',
    lat: 35.2958,
    lng: -80.7330,
    address: 'Student Union',
    details: 'Student parking, permit required',
  },
  {
    id: 'park-belk',
    name: 'Belk Deck',
    abbreviation: 'Belk Deck',
    category: 'parking',
    lat: 35.2989,
    lng: -80.7345,
    address: 'Belk Gym',
    details: 'Student/faculty parking',
  },
  {
    id: 'park-stadium',
    name: 'Stadium Deck',
    abbreviation: 'Stadium',
    category: 'parking',
    lat: 35.3010,
    lng: -80.7320,
    address: 'Jerry Richardson Stadium',
    details: 'Event and student parking',
  },
  {
    id: 'park-union',
    name: 'Union Deck',
    abbreviation: 'Union Deck',
    category: 'parking',
    lat: 35.2955,
    lng: -80.7335,
    address: 'Student Union',
    details: 'Student and visitor parking',
  },
  {
    id: 'park-academy',
    name: 'Academy Deck',
    abbreviation: 'Academy',
    category: 'parking',
    lat: 35.2998,
    lng: -80.7340,
    address: '9201 University City Blvd',
    details: 'Student parking near residence halls',
  },
]

export const CAMPUS_TRANSIT: CampusPOI[] = [
  {
    id: 'transit-lynx',
    name: 'UNC Charlotte Main Station (LYNX)',
    abbreviation: 'LYNX',
    category: 'bus',
    lat: 35.3060,
    lng: -80.7365,
    address: 'University City Blvd',
    details: 'LYNX Blue Line light rail station',
  },
  {
    id: 'transit-cone',
    name: 'Cone Center Bus Stop',
    abbreviation: 'Cone Stop',
    category: 'bus',
    lat: 35.2966,
    lng: -80.7339,
    address: 'Cone University Center',
    details: 'Niner Transit shuttle stop',
  },
  {
    id: 'transit-atkins',
    name: 'Atkins Library Bus Stop',
    abbreviation: 'Atkins Stop',
    category: 'bus',
    lat: 35.2970,
    lng: -80.7325,
    address: 'Atkins Library',
    details: 'Niner Transit shuttle stop',
  },
  {
    id: 'transit-belk',
    name: 'Belk Gym Bus Stop',
    abbreviation: 'Belk Stop',
    category: 'bus',
    lat: 35.2987,
    lng: -80.7343,
    address: 'Belk Gym',
    details: 'Niner Transit shuttle stop',
  },
  {
    id: 'transit-union',
    name: 'Student Union Bus Stop',
    abbreviation: 'Union Stop',
    category: 'bus',
    lat: 35.2957,
    lng: -80.7333,
    address: 'Student Union',
    details: 'Niner Transit shuttle stop',
  },
  {
    id: 'transit-robinson',
    name: 'Robinson Hall Bus Stop',
    abbreviation: 'Robinson Stop',
    category: 'bus',
    lat: 35.2960,
    lng: -80.7320,
    address: 'Robinson Hall',
    details: 'Niner Transit shuttle stop',
  },
]

export const CAMPUS_POIS: CampusPOI[] = [
  {
    id: 'bluelight-1',
    name: 'Blue-Light Phone - Atkins Library',
    category: 'bluelight',
    lat: 35.2973,
    lng: -80.7326,
    details: 'Emergency phone',
  },
  {
    id: 'bluelight-2',
    name: 'Blue-Light Phone - Cone Center',
    category: 'bluelight',
    lat: 35.2967,
    lng: -80.7340,
    details: 'Emergency phone',
  },
  {
    id: 'bluelight-3',
    name: 'Blue-Light Phone - Belk Gym',
    category: 'bluelight',
    lat: 35.2986,
    lng: -80.7343,
    details: 'Emergency phone',
  },
  {
    id: 'restroom-1',
    name: 'Restrooms - Cone Center',
    category: 'restroom',
    lat: 35.2969,
    lng: -80.7337,
    details: 'Public restrooms',
  },
  {
    id: 'restroom-2',
    name: 'Restrooms - Atkins Library',
    category: 'restroom',
    lat: 35.2972,
    lng: -80.7330,
    details: 'Public restrooms',
  },
  {
    id: 'ev-1',
    name: 'EV Charging - Cone Deck',
    category: 'ev',
    lat: 35.2963,
    lng: -80.7341,
    details: '2 charging stations',
  },
  {
    id: 'ev-2',
    name: 'EV Charging - Student Union Deck',
    category: 'ev',
    lat: 35.2959,
    lng: -80.7329,
    details: '2 charging stations',
  },
  {
    id: 'bike-1',
    name: 'Bike Racks - Atkins Library',
    category: 'bike',
    lat: 35.2970,
    lng: -80.7331,
    details: 'Covered bike parking',
  },
  {
    id: 'bike-2',
    name: 'Bike Racks - Cone Center',
    category: 'bike',
    lat: 35.2967,
    lng: -80.7339,
    details: 'Covered bike parking',
  },
]

export const ALL_CAMPUS_POIS: CampusPOI[] = [
  ...CAMPUS_BUILDINGS,
  ...CAMPUS_PARKING,
  ...CAMPUS_TRANSIT,
  ...CAMPUS_POIS,
]

for (const cat of Object.keys(POI_CATEGORIES) as POICategory[]) {
  POI_CATEGORIES[cat].count = ALL_CAMPUS_POIS.filter((p) => p.category === cat).length
}

export const searchPOIs = (query: string): CampusPOI[] => {
  const q = query.trim().toLowerCase()
  if (!q) return []

  return ALL_CAMPUS_POIS.filter((poi) => {
    const name = poi.name.toLowerCase()
    const abbr = (poi.abbreviation || '').toLowerCase()
    const details = (poi.details || '').toLowerCase()
    const address = (poi.address || '').toLowerCase()
    return (
      name.includes(q) ||
      abbr.includes(q) ||
      details.includes(q) ||
      address.includes(q)
    )
  })
}

export const UNC_CHARLOTTE_CENTER = { lat: 35.3071, lng: -80.7352 } as const

export const DEFAULT_ZOOM = 16
export const MIN_ZOOM = 13
export const MAX_ZOOM = 19

export const CAMPUS_BOUNDS = {
  north: 35.3120,
  south: 35.2930,
  east: -80.7280,
  west: -80.7430,
} as const