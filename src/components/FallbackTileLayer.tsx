import type { TileErrorEvent, TileEvent, TileLayerOptions } from "leaflet"
import L from "leaflet"
import { useCallback, useMemo } from "react"
import { TileLayer } from "react-leaflet"

type FallbackTileLayerProps = Omit<TileLayerOptions, "errorTileUrl"> & {
  url: string
  altUrl: string
  altSubdomains?: string | string[]
}

export function FallbackTileLayer({ url, altUrl, altSubdomains = "abc", ...options }: FallbackTileLayerProps) {
  const swapToAlt = useCallback((tile: HTMLElement, coords: L.Coords) => {
    const img = tile as HTMLImageElement
    if (img.dataset.altTried === "1") return
    img.dataset.altTried = "1"
    const subdomains = Array.isArray(altSubdomains) ? altSubdomains : altSubdomains.split("")
    img.src = L.Util.template(altUrl, {
      z: coords.z,
      x: coords.x,
      y: coords.y,
      s: subdomains[Math.abs(coords.x + coords.y) % subdomains.length],
      r: "",
    })
  }, [altUrl, altSubdomains])

  const eventHandlers = useMemo(() => ({
    tileerror: (event: TileErrorEvent) => {
      swapToAlt(event.tile, event.coords)
    },
    tileload: (event: TileEvent) => {
      const img = event.tile as HTMLImageElement
      if (!img.naturalWidth || !img.naturalHeight)
        swapToAlt(event.tile, event.coords)
    },
  }), [swapToAlt])

  return <TileLayer url={url} {...options} eventHandlers={eventHandlers} />
}
