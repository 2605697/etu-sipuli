import type { Marker as LeafletMarker } from "leaflet"
import L from "leaflet"
import { useEffect, useRef } from "react"
import { Marker, Popup } from "react-leaflet"

import blueIconUrl from "../assets/marker-icon.png"
import redIconUrl from "../assets/marker-icon-2x-red.png"
import shadowUrl from "../assets/marker-shadow.png"
import type { Place } from "../types"

const defaultIcon = new L.Icon({
  iconUrl: blueIconUrl,
  iconRetinaUrl: blueIconUrl,
  shadowUrl: shadowUrl,
  iconSize: [20, 33],
  iconAnchor: [10, 33],
  popupAnchor: [0, -25],
  shadowSize: [33, 33]
})

const selectedIcon = new L.Icon({
  iconUrl: redIconUrl,
  iconRetinaUrl: redIconUrl,
  shadowUrl: shadowUrl,
  iconSize: [20, 33],
  iconAnchor: [10, 33],
  popupAnchor: [0, -25],
  shadowSize: [33, 33]
})

interface PlaceMarkerProps {
  place: Place
  isSelected: boolean
  onSelect: (place: Place) => void
  onDeselect: () => void
}

export function PlaceMarker({ place, isSelected, onSelect, onDeselect }: PlaceMarkerProps) {
  const markerRef = useRef<LeafletMarker | null>(null)

  useEffect(() => {
    const leafletMarker = markerRef.current
    if (leafletMarker?.setIcon)
      leafletMarker.setIcon(isSelected ? selectedIcon : defaultIcon)
  }, [isSelected])

  const handleClick = () => {
    onSelect(place)
  }

  return (
    <Marker
      ref={markerRef}
      position={[place.Latitude, place.Longitude]}
      icon={isSelected ? selectedIcon : defaultIcon}
      eventHandlers={{ click: handleClick }}
    >
      <Popup eventHandlers={{ popupclose: onDeselect }}>{place.Name}</Popup>
    </Marker>
  )
}
