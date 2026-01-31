"use client"

import { useEffect, useRef } from "react"
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet"
import L from "leaflet"
import "leaflet/dist/leaflet.css"

// Fix for default marker icon in Leaflet with Next.js
const iconUrl = "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png"
const iconRetinaUrl = "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png"
const shadowUrl = "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png"

// Define custom icon
const customIcon = L.icon({
    iconUrl: iconUrl,
    iconRetinaUrl: iconRetinaUrl,
    shadowUrl: shadowUrl,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41],
})

interface OfficeLocation {
    id: string
    label: string
    lat: number
    lng: number
    name: string
    address: string
}

interface LocationsMapProps {
    location: OfficeLocation
}

function FlyToHelper({ center, zoom }: { center: [number, number]; zoom: number }) {
    const map = useMap()
    const previousCenter = useRef<[number, number] | null>(null)

    useEffect(() => {
        // Only fly if center has changed
        const currentLat = center[0]
        const currentLng = center[1]

        if (previousCenter.current) {
            const [prevLat, prevLng] = previousCenter.current
            // Simple check to avoid flying if already there
            if (prevLat !== currentLat || prevLng !== currentLng) {
                map.flyTo(center, zoom, {
                    duration: 2.5, // 2.5 seconds animation
                    easeLinearity: 0.25
                })
            }
        } else {
            // Initial load - fly from a global view or just set view?
            // Let's set view initially, fly only on changes? 
            // User asked for smooth zoom out and zoom in.
            // Actually map initializes at the center passed to MapContainer. 
            // We will just let FlyToHelper handle subsequent updates.
            map.setView(center, zoom)
        }
        previousCenter.current = center

    }, [center, zoom, map])

    return null
}

export default function LocationsMap({ location }: LocationsMapProps) {
    // Initial center (India generic or specific?)
    // We will start focused on the selected location.
    const center: [number, number] = [location.lat, location.lng]
    const zoom = 12

    return (
        <div className="w-full h-full relative z-0">
            <MapContainer
                center={center}
                zoom={zoom}
                scrollWheelZoom={false}
                style={{ height: "100%", width: "100%" }}
            // Force re-render if needed? No, FlyToHelper handles moves.
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                <FlyToHelper center={center} zoom={zoom} />

                <Marker position={center} icon={customIcon}>
                    <Popup>
                        <div className="font-sans">
                            <h3 className="font-bold text-sm mb-1">{location.name}</h3>
                            <p className="text-xs text-gray-600">{location.address}</p>
                        </div>
                    </Popup>
                </Marker>
            </MapContainer>
        </div>
    )
}
