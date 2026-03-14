"use client"

import { useEffect, useRef } from "react"
import L from "leaflet"
import "leaflet/dist/leaflet.css"

interface RideRoute {
  pickupLat: number
  pickupLng: number
  destLat: number
  destLng: number
}

interface MapComponentProps {
  isConnected: boolean
  rideRoute?: RideRoute | null
}

export default function MapComponent({ isConnected, rideRoute }: MapComponentProps) {
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstanceRef = useRef<L.Map | null>(null)
  const markerRef = useRef<L.Marker | null>(null)
  const pickupMarkerRef = useRef<L.Marker | null>(null)
  const destMarkerRef = useRef<L.Marker | null>(null)
  const routeLineRef = useRef<L.Polyline | null>(null)

  const saoPauloLocation: [number, number] = [-23.5505, -46.6333]

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return

    const map = L.map(mapRef.current, {
      center: saoPauloLocation,
      zoom: 15,
      zoomControl: false,
      attributionControl: false,
    })

    L.tileLayer("https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png", {
      maxZoom: 19,
    }).addTo(map)

    mapInstanceRef.current = map

    const driverIcon = L.divIcon({
      className: "driver-marker",
      html: `
        <div style="
          width: 48px;
          height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
        ">
          <div style="
            width: 40px;
            height: 40px;
            background: white;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 2px 8px rgba(0,0,0,0.2);
          ">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L4 20L12 16L20 20L12 2Z" fill="#3B82F6" stroke="#2563EB" strokeWidth="1"/>
            </svg>
          </div>
        </div>
      `,
      iconSize: [48, 48],
      iconAnchor: [24, 24],
    })

    const marker = L.marker(saoPauloLocation, { icon: driverIcon }).addTo(map)
    markerRef.current = marker

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove()
        mapInstanceRef.current = null
      }
    }
  }, [])

  useEffect(() => {
    if (!mapInstanceRef.current) return

    // Clear previous route elements
    if (pickupMarkerRef.current) {
      pickupMarkerRef.current.remove()
      pickupMarkerRef.current = null
    }
    if (destMarkerRef.current) {
      destMarkerRef.current.remove()
      destMarkerRef.current = null
    }
    if (routeLineRef.current) {
      routeLineRef.current.remove()
      routeLineRef.current = null
    }

    if (rideRoute) {
      const map = mapInstanceRef.current

      // Pickup marker (orange with down arrow)
      const pickupIcon = L.divIcon({
        className: "pickup-marker",
        html: `
          <div style="
            width: 36px;
            height: 36px;
            background: #F97316;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 2px 8px rgba(0,0,0,0.3);
            border: 3px solid white;
          ">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
              <path d="M12 16l-6-6h12l-6 6z"/>
            </svg>
          </div>
        `,
        iconSize: [36, 36],
        iconAnchor: [18, 18],
      })

      // Destination marker (green with up arrow)
      const destIcon = L.divIcon({
        className: "dest-marker",
        html: `
          <div style="
            width: 36px;
            height: 36px;
            background: #22C55E;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 2px 8px rgba(0,0,0,0.3);
            border: 3px solid white;
          ">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
              <path d="M12 8l6 6H6l6-6z"/>
            </svg>
          </div>
        `,
        iconSize: [36, 36],
        iconAnchor: [18, 18],
      })

      pickupMarkerRef.current = L.marker([rideRoute.pickupLat, rideRoute.pickupLng], { icon: pickupIcon }).addTo(map)
      destMarkerRef.current = L.marker([rideRoute.destLat, rideRoute.destLng], { icon: destIcon }).addTo(map)

      // Create route line with curves
      const driverPos = saoPauloLocation
      const pickupPos: [number, number] = [rideRoute.pickupLat, rideRoute.pickupLng]
      const destPos: [number, number] = [rideRoute.destLat, rideRoute.destLng]

      // Generate curved route points
      const generateCurvedPath = (start: [number, number], end: [number, number], numPoints = 20) => {
        const points: [number, number][] = []
        const midLat = (start[0] + end[0]) / 2
        const midLng = (start[1] + end[1]) / 2

        // Add some curve offset
        const offset = (Math.random() - 0.5) * 0.01
        const controlLat = midLat + offset
        const controlLng = midLng + offset

        for (let i = 0; i <= numPoints; i++) {
          const t = i / numPoints
          const lat = (1 - t) * (1 - t) * start[0] + 2 * (1 - t) * t * controlLat + t * t * end[0]
          const lng = (1 - t) * (1 - t) * start[1] + 2 * (1 - t) * t * controlLng + t * t * end[1]
          points.push([lat, lng])
        }
        return points
      }

      const routeToPickup = generateCurvedPath(driverPos, pickupPos)
      const routeToDestination = generateCurvedPath(pickupPos, destPos)
      const fullRoute = [...routeToPickup, ...routeToDestination]

      routeLineRef.current = L.polyline(fullRoute, {
        color: "#3B82F6",
        weight: 5,
        opacity: 0.9,
        lineJoin: "round",
        lineCap: "round",
      }).addTo(map)

      // Fit map to show all points
      const bounds = L.latLngBounds([driverPos, pickupPos, destPos])
      map.fitBounds(bounds, { padding: [60, 60] })
    } else {
      // Reset view to driver position
      mapInstanceRef.current.setView(saoPauloLocation, 15)
    }
  }, [rideRoute])

  return (
    <>
      <div ref={mapRef} className="w-full h-full" />
      <style jsx global>{`
        .driver-marker,
        .pickup-marker,
        .dest-marker {
          background: transparent !important;
          border: none !important;
        }
        .leaflet-container {
          font-family: inherit;
        }
      `}</style>
    </>
  )
}
