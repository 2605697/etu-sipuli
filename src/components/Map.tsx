import "leaflet/dist/leaflet.css"
import "react-leaflet-cluster/dist/assets/MarkerCluster.css"
import "react-leaflet-cluster/dist/assets/MarkerCluster.Default.css"

import L from "leaflet"
import { MapContainer, TileLayer, useMapEvents } from "react-leaflet"
import MarkerClusterGroup from "react-leaflet-cluster"

import { usePlaces } from "../context/usePlaces"
import { PlaceMarker } from "./PlaceMarker"

function MapClickHandler({ onMapClick }: { onMapClick: (e: L.LeafletMouseEvent) => void }) {
  useMapEvents({ click: onMapClick })
  return null
}

function Map() {
  const { places, selectedPlace, selectPlace } = usePlaces()

  return (
    <>
      <MapContainer style={{ height: "100dvh" }} center={[62.59, 29.77]} zoom={13}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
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
