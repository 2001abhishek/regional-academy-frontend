"use client"

import { useSearchParams } from "next/navigation"
import { Suspense } from "react"
import dynamic from "next/dynamic"

const LocationsMap = dynamic(() => import("@/components/locations-map"), {
  ssr: false
})

const OFFICE_LOCATIONS = [
  {
    id: "mumbai",
    label: "Mumbai, Maharashtra",
    name: "Regional Center - West",
    address: "Mumbai, Maharashtra, India",
    lat: 19.0760,
    lng: 72.8777,
  },
  {
    id: "visakhapatnam",
    label: "Visakhapatnam, Andhra Pradesh",
    name: "Regional Center - South East",
    address: "Visakhapatnam, Andhra Pradesh, India",
    lat: 17.6868,
    lng: 83.2185,
  },
  {
    id: "delhi",
    label: "Delhi",
    name: "Regional Center - North",
    address: "Delhi, India",
    lat: 28.6139,
    lng: 77.2090,
  },
  {
    id: "patna",
    label: "Patna, Bihar",
    name: "Regional Center - East",
    address: "Patna, Bihar, India",
    lat: 25.5941,
    lng: 85.1376,
  },
  {
    id: "ranchi",
    label: "Ranchi, Jharkhand",
    name: "Regional Center - Jharkhand",
    address: "Ranchi, Jharkhand, India",
    lat: 23.3441,
    lng: 85.3096,
  },
  {
    id: "jaipur",
    label: "Jaipur, Rajasthan",
    name: "Regional Center - Rajasthan",
    address: "Jaipur, Rajasthan, India",
    lat: 26.9124,
    lng: 75.7873,
  },
  {
    id: "kolkata",
    label: "Kolkata, West Bengal",
    name: "Regional Center - East",
    address: "Kolkata, West Bengal, India",
    lat: 22.5726,
    lng: 88.3639,
  },
  {
    id: "chennai",
    label: "Chennai, Tamil Nadu",
    name: "Regional Center - South",
    address: "Chennai, Tamil Nadu, India",
    lat: 13.0827,
    lng: 80.2707,
  }
]

export default function LocationsPage() {
  return (
    <Suspense fallback={<div className="w-full h-screen" />}>
      <LocationsContent />
    </Suspense>
  )
}

function LocationsContent() {
  const searchParams = useSearchParams()
  const city = searchParams.get("city") || "mumbai"

  const location =
    OFFICE_LOCATIONS.find(loc => loc.id === city) || OFFICE_LOCATIONS[0]

  return (
    <div className="w-full h-screen">
      <LocationsMap location={location} />
    </div>
  )
}