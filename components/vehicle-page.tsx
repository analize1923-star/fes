"use client"

import { ChevronLeft, CheckCircle } from "lucide-react"

interface VehiclePageProps {
  isOpen: boolean
  onClose: () => void
}

export function VehiclePage({ isOpen, onClose }: VehiclePageProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-white z-50 flex flex-col">
      {/* Header */}
      <div className="flex items-center px-4 py-4 border-b border-gray-200">
        <button onClick={onClose} className="p-1">
          <ChevronLeft className="w-6 h-6 text-gray-900" />
        </button>
        <h1 className="text-lg font-semibold text-gray-900 ml-2">Veículo</h1>
      </div>

      {/* Content */}
      <div className="flex-1 bg-gray-100 p-4">
        {/* Vehicle Card */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          {/* Card Header */}
          <div className="p-4">
            <div className="flex items-start justify-between mb-3">
              <span className="px-3 py-1 bg-gray-100 rounded-full text-sm font-semibold text-gray-800 italic">
                MOTO
              </span>
              <span className="text-green-500 font-medium">Aprovado</span>
            </div>

            {/* Vehicle Info */}
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">QFF-8B42</h2>
                <p className="text-sm text-gray-600">HONDA-CG 160 START (Cinza)</p>
              </div>
              <div className="w-20 h-16">
                <img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-bwLzhw2VOSruJb8OZVYkIvwqmoVA1p.png" alt="Moto" className="w-full h-full object-contain" />
              </div>
            </div>
          </div>

          {/* Vehicle Active Status */}
          <div className="px-4 py-3 border-t border-gray-100 flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-green-500 fill-green-500" />
            <span className="text-gray-900 font-medium">Veículo ativo</span>
          </div>
        </div>
      </div>

      {/* Bottom Button */}
      <div className="p-4 bg-white">
        <button className="w-full bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-4 rounded-full transition-colors">
          Adicionar
        </button>
      </div>
    </div>
  )
}
