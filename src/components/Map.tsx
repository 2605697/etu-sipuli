import "leaflet/dist/leaflet.css"
import "react-leaflet-cluster/dist/assets/MarkerCluster.css"
import "react-leaflet-cluster/dist/assets/MarkerCluster.Default.css"
import "../assets/marker-cluster-colors.css"

import L from "leaflet"
import { useEffect } from "react"
import { MapContainer, useMap, useMapEvents } from "react-leaflet"
import MarkerClusterGroup from "react-leaflet-cluster"

import { usePlaces } from "../context/usePlaces"
import { FallbackTileLayer } from "./FallbackTileLayer"
import { PlaceMarker } from "./PlaceMarker"

function MapClickHandler({ onMapClick }: { onMapClick: (e: L.LeafletMouseEvent) => void }) {
  useMapEvents({ click: onMapClick })
  return null
}

function SelectedPlaceZoom({ selectedPlace, zoomFromListRef }: { selectedPlace: { Latitude: number; Longitude: number } | null; zoomFromListRef: React.RefObject<boolean> }) {
  const map = useMap()

  useEffect(() => {
    if (selectedPlace && zoomFromListRef.current) {
      map.flyTo([selectedPlace.Latitude, selectedPlace.Longitude], 17, { animate: true, duration: 1 })
      zoomFromListRef.current = false
    }
  }, [selectedPlace, zoomFromListRef, map])

  return null
}

function Map() {
  const { places, selectedPlace, selectPlace, zoomFromListRef } = usePlaces()

  return (
    <>
      <MapContainer style={{ height: "100dvh" }} center={[62.59, 29.77]} zoom={13}>
        <FallbackTileLayer
          attribution={
            "&copy; <a href='https://stadiamaps.com/attribution/'>Stadia Maps</a> "
            + "&copy; <a href='https://stamen.com/'>Stamen Design</a> "
            + "&copy; <a href='https://www.openstreetmap.org/copyright'>OpenStreetMap</a>"
          }
          url="https://tiles.stadiamaps.com/tiles/stamen_watercolor/{z}/{x}/{y}.jpg"
          maxNativeZoom={16}
          altUrl="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <SelectedPlaceZoom selectedPlace={selectedPlace} zoomFromListRef={zoomFromListRef} />
        <MapClickHandler onMapClick={() => selectPlace(null)} />
        <MarkerClusterGroup chunkedLoading maxClusterRadius={40} disableClusteringAtZoom={17} spiderfyOnMaxZoom={false}>
          {places.map(p => (
            <PlaceMarker
              key={p.ID}
              place={p}
              isSelected={selectedPlace?.ID === p.ID}
              onSelect={selectPlace}
              onDeselect={() => selectPlace(null)}
            />
          ))}
        </MarkerClusterGroup>
      </MapContainer>
    </>
  )
}

export default Map
