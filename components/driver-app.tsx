"use client"

import { useState, useEffect, useRef } from "react"
import dynamic from "next/dynamic"
import {
  Menu,
  ChevronDown,
  Building2,
  Navigation,
  Layers,
  Shield,
  X,
  SlidersHorizontal,
  ClipboardList,
  Phone,
  MessageSquare,
  MapPin,
  User,
  Zap,
  CheckCircle,
} from "lucide-react"
import { SideMenu } from "./side-menu"
import { ProfileSettings } from "./profile-settings"

const MapComponent = dynamic(() => import("./map-component"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full bg-gray-100 flex items-center justify-center">
      <div className="animate-pulse text-gray-500">Carregando mapa...</div>
    </div>
  ),
})

interface RideRequest {
  id: string
  passengerName: string
  pickup: string
  pickupShort: string
  destination: string
  destinationShort: string
  pickupDistance: string
  pickupTime: string
  rideDistance: string
  rideTime: string
  price: string
  priceMultiplier: string
  acceptance: string
  bonus: string
  rating: number
  totalRides: number
  isPremium: boolean
  pickupLat: number
  pickupLng: number
  destLat: number
  destLng: number
}

const saoPauloRides: RideRequest[] = [
  {
    id: "1",
    passengerName: "Carlos Mendes",
    pickup: "Rua Lamartine Holanda Júnior, 515, Pinheiros",
    pickupShort: "Rua Lamartine Holanda, 515",
    destination: "Av. Paulista, 1578 - Bela Vista",
    destinationShort: "Av. Paulista, 1578",
    pickupDistance: "2km",
    pickupTime: "6min",
    rideDistance: "8,7km",
    rideTime: "12min",
    price: "10,60",
    priceMultiplier: "x1,3",
    acceptance: "100%",
    bonus: "0,91",
    rating: 4.91,
    totalRides: 71,
    isPremium: true,
    pickupLat: -23.5629,
    pickupLng: -46.6844,
    destLat: -23.5614,
    destLng: -46.6558,
  },
  {
    id: "2",
    passengerName: "Fernanda Silva",
    pickup: "Rua Oscar Freire, 900, Jardins",
    pickupShort: "Rua Oscar Freire, 900",
    destination: "Shopping Eldorado, Pinheiros",
    destinationShort: "Shopping Eldorado",
    pickupDistance: "1,5km",
    pickupTime: "4min",
    rideDistance: "5,2km",
    rideTime: "9min",
    price: "8,50",
    priceMultiplier: "x1,1",
    acceptance: "98%",
    bonus: "0,50",
    rating: 4.85,
    totalRides: 234,
    isPremium: true,
    pickupLat: -23.5621,
    pickupLng: -46.6694,
    destLat: -23.5728,
    destLng: -46.6959,
  },
  {
    id: "3",
    passengerName: "Roberto Almeida",
    pickup: "Av. Brigadeiro Faria Lima, 2232, Itaim Bibi",
    pickupShort: "Av. Faria Lima, 2232",
    destination: "Aeroporto Congonhas - Terminal Principal",
    destinationShort: "Aeroporto Congonhas",
    pickupDistance: "3km",
    pickupTime: "8min",
    rideDistance: "12,3km",
    rideTime: "18min",
    price: "24,90",
    priceMultiplier: "x1,5",
    acceptance: "100%",
    bonus: "2,30",
    rating: 4.78,
    totalRides: 156,
    isPremium: false,
    pickupLat: -23.5729,
    pickupLng: -46.6867,
    destLat: -23.6261,
    destLng: -46.6564,
  },
  {
    id: "4",
    passengerName: "Ana Paula Costa",
    pickup: "Rua Augusta, 1200, Consolação",
    pickupShort: "Rua Augusta, 1200",
    destination: "Estação Pinheiros do Metrô",
    destinationShort: "Estação Pinheiros",
    pickupDistance: "1,8km",
    pickupTime: "5min",
    rideDistance: "6,1km",
    rideTime: "11min",
    price: "12,40",
    priceMultiplier: "x1,2",
    acceptance: "95%",
    bonus: "0,75",
    rating: 4.92,
    totalRides: 89,
    isPremium: true,
    pickupLat: -23.5534,
    pickupLng: -46.656,
    destLat: -23.5672,
    destLng: -46.7019,
  },
  {
    id: "5",
    passengerName: "Marcos Oliveira",
    pickup: "Praça da Sé, Centro",
    pickupShort: "Praça da Sé",
    destination: "Shopping Ibirapuera, Moema",
    destinationShort: "Shopping Ibirapuera",
    pickupDistance: "2,5km",
    pickupTime: "7min",
    rideDistance: "9,8km",
    rideTime: "15min",
    price: "18,70",
    priceMultiplier: "x1,4",
    acceptance: "100%",
    bonus: "1,50",
    rating: 4.65,
    totalRides: 412,
    isPremium: false,
    pickupLat: -23.5502,
    pickupLng: -46.6339,
    destLat: -23.6095,
    destLng: -46.669,
  },
  {
    id: "6",
    passengerName: "Juliana Santos",
    pickup: "Av. Rebouças, 3970, Pinheiros",
    pickupShort: "Av. Rebouças, 3970",
    destination: "Hospital Albert Einstein, Morumbi",
    destinationShort: "Hospital Albert Einstein",
    pickupDistance: "1,2km",
    pickupTime: "3min",
    rideDistance: "7,5km",
    rideTime: "13min",
    price: "15,20",
    priceMultiplier: "x1,3",
    acceptance: "100%",
    bonus: "1,10",
    rating: 4.88,
    totalRides: 67,
    isPremium: true,
    pickupLat: -23.5619,
    pickupLng: -46.6789,
    destLat: -23.6006,
    destLng: -46.7168,
  },
  {
    id: "7",
    passengerName: "Pedro Henrique",
    pickup: "Rua da Consolação, 2200, Consolação",
    pickupShort: "Rua da Consolação, 2200",
    destination: "Parque Ibirapuera - Portão 3",
    destinationShort: "Parque Ibirapuera",
    pickupDistance: "2,2km",
    pickupTime: "6min",
    rideDistance: "4,9km",
    rideTime: "8min",
    price: "9,80",
    priceMultiplier: "x1,0",
    acceptance: "92%",
    bonus: "0,40",
    rating: 4.72,
    totalRides: 198,
    isPremium: false,
    pickupLat: -23.5536,
    pickupLng: -46.6619,
    destLat: -23.5874,
    destLng: -46.6576,
  },
  {
    id: "8",
    passengerName: "Camila Rodrigues",
    pickup: "Av. Engenheiro Luís Carlos Berrini, 1500",
    pickupShort: "Av. Berrini, 1500",
    destination: "Shopping Morumbi, Av. Roque Petroni",
    destinationShort: "Shopping Morumbi",
    pickupDistance: "0,8km",
    pickupTime: "2min",
    rideDistance: "3,2km",
    rideTime: "6min",
    price: "7,90",
    priceMultiplier: "x1,1",
    acceptance: "100%",
    bonus: "0,35",
    rating: 4.95,
    totalRides: 45,
    isPremium: true,
    pickupLat: -23.5992,
    pickupLng: -46.6898,
    destLat: -23.6229,
    destLng: -46.6989,
  },
]

export default function DriverApp() {
  const [isConnected, setIsConnected] = useState(false)
  const [showPromo, setShowPromo] = useState(true)
  const [balance, setBalance] = useState("0,00")
  const [menuOpen, setMenuOpen] = useState(false)
  const [showSolicitations, setShowSolicitations] = useState(false)
  const [showProfileSettings, setShowProfileSettings] = useState(false)

  const [currentRide, setCurrentRide] = useState<RideRequest | null>(null)
  const [rideAccepted, setRideAccepted] = useState(false)
  const [isSearching, setIsSearching] = useState(false)
  const rideTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  const rideRoute =
    currentRide && !rideAccepted
      ? {
          pickupLat: currentRide.pickupLat,
          pickupLng: currentRide.pickupLng,
          destLat: currentRide.destLat,
          destLng: currentRide.destLng,
        }
      : null

  useEffect(() => {
    const delay = 10000 + Math.random() * 5000 // 10-15 seconds
    const timer = setTimeout(() => {
      setShowSolicitations(true)
    }, delay)

    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (isConnected && !currentRide && !rideAccepted) {
      setIsSearching(true)
      const delay = 30000 + Math.random() * 10000
      rideTimeoutRef.current = setTimeout(() => {
        const randomRide = saoPauloRides[Math.floor(Math.random() * saoPauloRides.length)]
        setCurrentRide({ ...randomRide, id: Date.now().toString() })
        setIsSearching(false)
        if (audioRef.current) {
          audioRef.current.play().catch(() => {})
        }
      }, delay)
    } else {
      setIsSearching(false)
    }

    return () => {
      if (rideTimeoutRef.current) {
        clearTimeout(rideTimeoutRef.current)
      }
    }
  }, [isConnected, currentRide, rideAccepted])

  const handleToggleConnection = () => {
    if (isConnected) {
      setIsConnected(false)
      setCurrentRide(null)
      setRideAccepted(false)
      setIsSearching(false)
    } else {
      setIsConnected(true)
    }
  }

  const handleAcceptRide = () => {
    setRideAccepted(true)
    setBalance((prev) => {
      const current = Number.parseFloat(prev.replace(",", "."))
      const price = Number.parseFloat(currentRide?.price.replace(",", ".") || "0")
      return (current + price).toFixed(2).replace(".", ",")
    })
  }

  const handleRejectRide = () => {
    setCurrentRide(null)
  }

  const handleFinishRide = () => {
    setCurrentRide(null)
    setRideAccepted(false)
  }

  return (
    <div className="relative h-screen w-full overflow-hidden bg-gray-100">
      <audio ref={audioRef} src="https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3" preload="auto" />

      <div className="absolute inset-0 z-0">
        <MapComponent isConnected={isConnected} rideRoute={rideRoute} />
      </div>

      <ProfileSettings isOpen={showProfileSettings} onClose={() => setShowProfileSettings(false)} />

      <div className="relative z-10 h-full flex flex-col pointer-events-none">
        {/* Top Header */}
        <div className="p-4 flex items-center justify-between pointer-events-auto">
          <button
            onClick={() => setMenuOpen(true)}
            className="relative w-12 h-12 bg-white rounded-xl shadow-lg flex items-center justify-center"
          >
            <Menu className="w-6 h-6 text-gray-800" />
            <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 rounded-full" />
          </button>

          <button className="flex items-center gap-1 bg-gray-800 text-white px-4 py-2.5 rounded-full shadow-lg">
            <span className="font-semibold">R${balance}</span>
            <ChevronDown className="w-4 h-4" />
          </button>

          {currentRide && !rideAccepted ? (
            <button
              onClick={handleRejectRide}
              className="w-12 h-12 bg-gray-800/80 rounded-full flex items-center justify-center"
            >
              <X className="w-6 h-6 text-white" />
            </button>
          ) : (
            <div className="w-12" />
          )}
        </div>

        <div className="flex-1 relative">
          <div className="absolute left-4 bottom-4 pointer-events-auto">
            <button className="w-11 h-11 bg-white rounded-full shadow-lg flex items-center justify-center border-2 border-blue-500">
              <Shield className="w-5 h-5 text-blue-500" />
            </button>
          </div>

          <div className="absolute right-4 bottom-4 flex flex-col gap-3 pointer-events-auto">
            <button className="w-11 h-11 bg-white rounded-full shadow-md flex items-center justify-center">
              <Building2 className="w-5 h-5 text-gray-700" />
            </button>
            <button className="w-11 h-11 bg-white rounded-full shadow-md flex items-center justify-center">
              <Navigation className="w-5 h-5 text-gray-700" />
            </button>
            <button className="w-11 h-11 bg-white rounded-full shadow-md flex items-center justify-center">
              <Layers className="w-5 h-5 text-gray-700" />
            </button>
          </div>
        </div>

        {currentRide && !rideAccepted && (
          <div className="pointer-events-auto">
            {/* Dark header with price */}
            <div className="bg-gray-900 text-white px-4 py-4 rounded-t-3xl">
              <div className="text-center">
                <p className="text-gray-400 text-sm">Moto</p>
                <p className="text-4xl font-bold mt-1">R${currentRide.price}</p>
                <div className="flex items-center justify-center gap-2 mt-3">
                  <span className="flex items-center gap-1 bg-gray-800 px-3 py-1.5 rounded-full text-xs">
                    <Zap className="w-3 h-3 text-yellow-400" />
                    Preço {currentRide.priceMultiplier}
                  </span>
                  <span className="flex items-center gap-1 bg-gray-800 px-3 py-1.5 rounded-full text-xs">
                    <span className="text-green-400 font-bold">💯</span> {currentRide.acceptance}
                  </span>
                  <span className="flex items-center gap-1 bg-gray-800 px-3 py-1.5 rounded-full text-xs">
                    <span className="text-yellow-400">⬆</span> R${currentRide.bonus}
                  </span>
                </div>
              </div>
            </div>

            {/* White section with passenger info */}
            <div className="bg-white px-4 py-4">
              <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-100">
                <User className="w-4 h-4 text-gray-600" />
                <span className="font-bold">{currentRide.rating}</span>
                <span className="text-gray-400">·</span>
                <span className="text-gray-600">{currentRide.totalRides} corridas</span>
                {currentRide.isPremium && (
                  <>
                    <CheckCircle className="w-4 h-4 text-green-500 ml-2" />
                    <span className="text-green-600 font-medium">Perfil Premium</span>
                  </>
                )}
              </div>

              {/* Pickup location */}
              <div className="flex items-start gap-3 mb-3">
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full mt-1" />
                  <div className="w-0.5 h-10 bg-gray-300" />
                </div>
                <div>
                  <p className="font-bold text-gray-900 flex items-center gap-1">
                    <span className="text-yellow-500">⬇</span>
                    {currentRide.pickupTime} ({currentRide.pickupDistance})
                  </p>
                  <p className="text-gray-600 text-sm mt-0.5">{currentRide.pickup}</p>
                </div>
              </div>

              {/* Destination */}
              <div className="flex items-start gap-3 mb-5">
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 bg-red-500 rounded-full mt-1" />
                </div>
                <div>
                  <p className="font-bold text-gray-900 flex items-center gap-1">
                    <span className="text-red-500">⬆</span>
                    {currentRide.rideTime} ({currentRide.rideDistance})
                  </p>
                  <p className="text-gray-600 text-sm mt-0.5">{currentRide.destination}</p>
                </div>
              </div>

              {/* Accept button */}
              <button
                onClick={handleAcceptRide}
                className="w-full py-4 bg-yellow-400 rounded-full font-bold text-gray-900 text-lg active:bg-yellow-500 transition-colors"
              >
                Aceitar
              </button>
            </div>
          </div>
        )}

        {/* Ride in progress */}
        {rideAccepted && currentRide && (
          <div className="bg-white shadow-2xl pointer-events-auto">
            <div className="flex justify-center pt-2 pb-1">
              <div className="w-10 h-1 bg-gray-300 rounded-full" />
            </div>
            <div className="mx-4 mb-4 p-4 bg-green-50 border-2 border-green-500 rounded-xl">
              <div className="flex items-center justify-between mb-3">
                <p className="font-bold text-green-700">Corrida em andamento</p>
                <span className="px-2 py-1 bg-green-500 text-white text-xs rounded-full">Ativa</span>
              </div>

              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                  <span className="text-xl font-bold text-gray-600">{currentRide.passengerName.charAt(0)}</span>
                </div>
                <div>
                  <p className="font-semibold text-gray-800">{currentRide.passengerName}</p>
                  <p className="text-sm text-gray-600">{currentRide.destinationShort}</p>
                </div>
              </div>

              <div className="flex gap-2 mb-3">
                <button className="flex-1 py-2 bg-white border border-gray-300 rounded-lg flex items-center justify-center gap-2">
                  <Phone className="w-4 h-4" />
                  <span className="text-sm">Ligar</span>
                </button>
                <button className="flex-1 py-2 bg-white border border-gray-300 rounded-lg flex items-center justify-center gap-2">
                  <MessageSquare className="w-4 h-4" />
                  <span className="text-sm">Mensagem</span>
                </button>
                <button className="flex-1 py-2 bg-white border border-gray-300 rounded-lg flex items-center justify-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm">Navegar</span>
                </button>
              </div>

              <button onClick={handleFinishRide} className="w-full py-3 bg-green-500 rounded-full font-bold text-white">
                Finalizar Corrida
              </button>
            </div>
          </div>
        )}

        {/* Bottom section - only show when no ride request */}
        {!currentRide && (
          <div className="bg-white shadow-2xl pointer-events-auto">
            <div className="flex justify-center pt-2 pb-1">
              <div className="w-10 h-1 bg-gray-300 rounded-full" />
            </div>

            {showSolicitations && (
              <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-gray-900">Solicitações (1)</span>
                  <span className="px-2 py-0.5 bg-orange-400 text-white text-xs font-medium rounded">Nova</span>
                </div>
                <button className="text-gray-500 text-sm">Mais &gt;</button>
              </div>
            )}

            {showPromo && (
              <div className="relative mx-3 mb-2 rounded-xl overflow-hidden">
                <img
                  src="/images/image.png"
                  alt="Ganhe R$500 indicando um motoca pra 99 Moto"
                  className="w-full h-auto"
                />
                <button
                  onClick={() => setShowPromo(false)}
                  className="absolute top-2 right-2 w-5 h-5 bg-black/30 rounded-full flex items-center justify-center"
                >
                  <X className="w-3 h-3 text-white" />
                </button>
              </div>
            )}

            <div className="flex items-center justify-between px-3 pb-2 gap-2">
              <button
                onClick={() => setShowProfileSettings(true)}
                className="relative w-10 h-10 flex items-center justify-center"
              >
                <SlidersHorizontal className="w-5 h-5 text-gray-600" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
              </button>

              <button
                onClick={handleToggleConnection}
                disabled={rideAccepted}
                className={`flex-1 py-3 rounded-full font-bold text-base transition-all ${
                  rideAccepted
                    ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                    : isConnected
                      ? isSearching
                        ? "bg-yellow-100 text-gray-900"
                        : "bg-red-500 text-white"
                      : "bg-yellow-400 text-gray-900"
                }`}
              >
                {rideAccepted ? (
                  "Em corrida"
                ) : isConnected ? (
                  isSearching ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-500 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-yellow-500"></span>
                      </span>
                      Buscando
                    </span>
                  ) : (
                    "Desconectar"
                  )
                ) : (
                  "Conectar"
                )}
              </button>

              <button className="w-10 h-10 flex items-center justify-center">
                <ClipboardList className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>
        )}
      </div>

      <SideMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} balance={balance} />
    </div>
  )
}
