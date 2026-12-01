import type { Marker as LeafletMarker } from "leaflet"
import L from "leaflet"
import { useEffect, useRef } from "react"
import { Marker, Popup } from "react-leaflet"

import redIconUrl from "../assets/marker-icon-2x-red.png"
import shadowUrl from "../assets/marker-shadow.png"
import type { Place } from "../types"

const defaultIcon = new L.Icon.Default()
const selectedIcon = new L.Icon({
  iconUrl: redIconUrl,
  iconRetinaUrl: redIconUrl,
  shadowUrl: shadowUrl,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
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
    if (leafletMarker)
      if (isSelected)
        leafletMarker.openPopup()
      else leafletMarker.closePopup()

  }, [isSelected])

  const handleClick = () => {
    if (isSelected)
      markerRef.current?.openPopup()
    else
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
