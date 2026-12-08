import { type PropsWithChildren, useRef, useState } from "react"

import type { Place } from "../types"
import { PlaceContext } from "./PlaceContext"

const fetchPlaces = async (): Promise<Place[]> => {
  return await (await fetch(import.meta.env.VITE_SERVER_URL + "/api/places")).json()
}

export function PlaceProvider({ children }: PropsWithChildren) {
  const [places, setPlaces] = useState<Place[]>([])
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null)
  const zoomFromListRef = useRef(false)

  const searchPlaces = async () => {
    const results = await fetchPlaces()
    setPlaces(results)
  }

  if (places.length === 0) searchPlaces()

  const selectPlace = (place: Place | null) => {
    setSelectedPlace(place)
  }

  const selectPlaceFromList = (place: Place | null) => {
    zoomFromListRef.current = true
    setSelectedPlace(place)
  }

  return (
    <PlaceContext.Provider
      value={{
        places,
        selectedPlace,
        searchPlaces,
        selectPlace,
        selectPlaceFromList,
        zoomFromListRef,
      }}
    >
      {children}
    </PlaceContext.Provider>
  )
}
