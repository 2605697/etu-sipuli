export type Place = {
  ID: number
  Name: string
  UserID: number
  Latitude: number
  Longitude: number
}

export type PlaceFilters = {
  distance?: number
}

export interface IPlaceContext {
  places: Place[]
  selectedPlace: Place | null

  searchPlaces: (filters: PlaceFilters) => Promise<void>
  selectPlace: (place: Place | null) => void
  selectPlaceFromList: (place: Place | null) => void
  zoomFromListRef: React.RefObject<boolean>
}

export type User = {
  ID: number
  Name: string
  Token: string
}

export interface ILoginContext {
  user: User | null
  login: (name: string, password: string) => Promise<void>
  register: (name: string, password: string) => Promise<void>
  logout: () => void
}
