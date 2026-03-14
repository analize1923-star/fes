"use client"

import type React from "react"

import { useState, useRef } from "react"
import { ChevronLeft, ChevronRight, Camera, Car } from "lucide-react"

interface ProfileSettingsProps {
  isOpen: boolean
  onClose: () => void
}

export function ProfileSettings({ isOpen, onClose }: ProfileSettingsProps) {
  const [driverName, setDriverName] = useState("Edergildo ******")
  const [profilePhoto, setProfilePhoto] = useState<string | null>(null)
  const [vehicle, setVehicle] = useState({
    type: "MOTO",
    plate: "QFF-8B42",
    model: "HONDA-CG 160 START",
    color: "Cinza",
  })
  const [showVehicleEdit, setShowVehicleEdit] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  if (!isOpen) return null

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setProfilePhoto(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  if (showVehicleEdit) {
    return (
      <div className="fixed inset-0 z-50 bg-white">
        {/* Header */}
        <div className="flex items-center px-4 py-4 border-b border-gray-200">
          <button onClick={() => setShowVehicleEdit(false)} className="p-1">
            <ChevronLeft className="w-6 h-6 text-gray-800" />
          </button>
          <h1 className="ml-2 text-lg font-semibold text-gray-900">Editar Veículo</h1>
        </div>

        <div className="p-4 space-y-4">
          {/* Vehicle Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Tipo de Veículo</label>
            <select
              value={vehicle.type}
              onChange={(e) => setVehicle({ ...vehicle, type: e.target.value })}
              className="w-full p-3 border border-gray-300 rounded-lg text-gray-900 bg-white"
            >
              <option value="MOTO">Moto</option>
              <option value="CARRO">Carro</option>
              <option value="BICICLETA">Bicicleta</option>
            </select>
          </div>

          {/* Plate */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Placa</label>
            <input
              type="text"
              value={vehicle.plate}
              onChange={(e) => setVehicle({ ...vehicle, plate: e.target.value.toUpperCase() })}
              className="w-full p-3 border border-gray-300 rounded-lg text-gray-900"
              placeholder="ABC-1234"
              maxLength={8}
            />
          </div>

          {/* Model */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Modelo</label>
            <input
              type="text"
              value={vehicle.model}
              onChange={(e) => setVehicle({ ...vehicle, model: e.target.value })}
              className="w-full p-3 border border-gray-300 rounded-lg text-gray-900"
              placeholder="Ex: Honda CG 160"
            />
          </div>

          {/* Color */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Cor</label>
            <input
              type="text"
              value={vehicle.color}
              onChange={(e) => setVehicle({ ...vehicle, color: e.target.value })}
              className="w-full p-3 border border-gray-300 rounded-lg text-gray-900"
              placeholder="Ex: Preta"
            />
          </div>
        </div>

        {/* Save Button */}
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-200">
          <button
            onClick={() => setShowVehicleEdit(false)}
            className="w-full py-4 bg-yellow-400 rounded-full font-bold text-gray-900"
          >
            Salvar
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 z-50 bg-white">
      {/* Header */}
      <div className="flex items-center px-4 py-4 border-b border-gray-200">
        <button onClick={onClose} className="p-1">
          <ChevronLeft className="w-6 h-6 text-gray-800" />
        </button>
        <h1 className="ml-2 text-lg font-semibold text-gray-900">Configurações</h1>
      </div>

      <div className="p-4 space-y-6">
        {/* Profile Photo */}
        <div className="flex flex-col items-center">
          <div
            className="relative w-24 h-24 rounded-full bg-gray-200 overflow-hidden cursor-pointer"
            onClick={() => fileInputRef.current?.click()}
          >
            {profilePhoto ? (
              <img
                src={profilePhoto || "/placeholder.svg"}
                alt="Foto de perfil"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <Camera className="w-8 h-8 text-gray-400" />
              </div>
            )}
            <div className="absolute bottom-0 inset-x-0 bg-black/50 py-1 text-center">
              <span className="text-white text-xs">Alterar</span>
            </div>
          </div>
          <input ref={fileInputRef} type="file" accept="image/*" onChange={handlePhotoChange} className="hidden" />
          <p className="mt-2 text-sm text-gray-500">Toque para alterar a foto</p>
        </div>

        {/* Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Nome</label>
          <input
            type="text"
            value={driverName}
            onChange={(e) => setDriverName(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg text-gray-900"
            placeholder="Seu nome"
          />
        </div>

        {/* Vehicle */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Veículo</label>
          <button
            onClick={() => setShowVehicleEdit(true)}
            className="w-full p-4 border border-gray-300 rounded-lg flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                <Car className="w-5 h-5 text-gray-600" />
              </div>
              <div className="text-left">
                <p className="font-semibold text-gray-900">{vehicle.plate}</p>
                <p className="text-sm text-gray-500">
                  {vehicle.model} ({vehicle.color})
                </p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>
        </div>
      </div>

      {/* Save Button */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-200">
        <button onClick={onClose} className="w-full py-4 bg-yellow-400 rounded-full font-bold text-gray-900">
          Salvar
        </button>
      </div>
    </div>
  )
}
