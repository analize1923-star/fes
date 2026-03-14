"use client"

import { ChevronLeft, ChevronRight, Star } from "lucide-react"

interface DriverProfileProps {
  isOpen: boolean
  onClose: () => void
  driverName: string
  profileImage: string
}

export function DriverProfile({ isOpen, onClose, driverName, profileImage }: DriverProfileProps) {
  if (!isOpen) return null

  const badges = [
    {
      id: 1,
      name: "Pontual",
      icon: "/orange-bus-vehicle-punctual-icon.jpg",
      isNew: true,
    },
    {
      id: 2,
      name: "Bom condutor",
      icon: "/driver-with-mustache-good-driver-icon.jpg",
      isNew: true,
    },
    {
      id: 3,
      name: "Sabe o caminho",
      icon: "/orange-location-pin-sparkle-knows-the-way-icon.jpg",
      isNew: true,
    },
    {
      id: 4,
      name: "Veículo limpo",
      icon: "/clean-vehicle-car-sparkle-icon.jpg",
      isNew: true,
    },
  ]

  return (
    <div className="fixed inset-0 z-[60] bg-white">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-4 border-b border-gray-200">
        <button onClick={onClose} className="flex items-center gap-1 text-gray-800">
          <ChevronLeft className="w-6 h-6" />
          <span className="font-semibold text-lg">Perfil</span>
        </button>
        <button className="text-gray-600 font-medium">Configurações</button>
      </div>

      {/* Content */}
      <div className="px-6 py-6 overflow-y-auto" style={{ maxHeight: "calc(100vh - 60px)" }}>
        {/* Profile Photo */}
        <div className="flex justify-center mb-4">
          <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-gray-200">
            <img
              src={profileImage || "/placeholder.svg"}
              alt="Profile"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>

        {/* Name */}
        <h2 className="text-center font-bold text-xl text-gray-900 uppercase mb-3">{driverName}</h2>

        {/* Public Profile Button */}
        <div className="flex justify-center mb-6">
          <button className="px-5 py-2 border border-gray-300 rounded-full text-gray-700 font-medium text-sm">
            Ver perfil público
          </button>
        </div>

        {/* Stats */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center">
            <div className="text-center px-8">
              <p className="font-bold text-2xl text-gray-900">0</p>
              <p className="text-sm text-gray-500">Corridas</p>
            </div>

            <div className="w-px h-12 bg-gray-300" />

            <div className="text-center px-8">
              <p className="font-bold text-2xl text-gray-900">0</p>
              <p className="text-sm text-gray-500">Meses</p>
            </div>
          </div>
        </div>

        {/* Rating Section */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <span className="font-bold text-xl text-gray-900">Avaliação 5</span>
              <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
            </div>
            <button className="flex items-center text-gray-500 text-sm">
              Como funciona <ChevronRight className="w-4 h-4 ml-1" />
            </button>
          </div>
          <p className="text-gray-500 text-sm mb-4">Média das 100 últimas avaliações de corridas</p>

          {/* Rating Bars */}
          <div className="space-y-2">
            {[5, 4, 3, 2, 1].map((stars) => (
              <div key={stars} className="flex items-center gap-3">
                <span className="text-sm text-gray-600 w-8">
                  {stars} <Star className="w-3 h-3 inline text-yellow-500 fill-yellow-500" />
                </span>
                <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-yellow-400 rounded-full" style={{ width: stars === 5 ? "0%" : "0%" }} />
                </div>
                <span className="text-sm text-gray-600 w-6 text-right">0</span>
              </div>
            ))}
          </div>
        </div>

        {/* Positive Ratings Section */}
        <div className="mt-8">
          <h3 className="font-bold text-xl text-gray-900 mb-4">Minhas avaliações positivas</h3>

          <div className="flex gap-4 overflow-x-auto pb-4">
            {badges.map((badge) => (
              <div key={badge.id} className="flex flex-col items-center min-w-[80px]">
                <div className="relative">
                  {badge.isNew && (
                    <span className="absolute -top-1 -right-1 px-2 py-0.5 bg-orange-500 text-white text-xs font-bold rounded-full z-10">
                      Novo
                    </span>
                  )}
                  <div className="w-16 h-16 rounded-full bg-orange-50 flex items-center justify-center overflow-hidden">
                    <img src={badge.icon || "/placeholder.svg"} alt={badge.name} className="w-12 h-12 object-contain" />
                  </div>
                </div>
                <span className="text-sm text-gray-700 text-center mt-2">{badge.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
