"use client"

import { useState } from "react"
import {
  X,
  ChevronRight,
  DollarSign,
  Gift,
  Users,
  Fuel,
  HelpCircle,
  Bell,
  GraduationCap,
  ShoppingBag,
  Car,
  Clock,
} from "lucide-react"
import { VehiclePage } from "./vehicle-page"
import { DriverProfile } from "./driver-profile"

interface SideMenuProps {
  isOpen: boolean
  onClose: () => void
  balance: string
}

export function SideMenu({ isOpen, onClose, balance }: SideMenuProps) {
  const [showVehiclePage, setShowVehiclePage] = useState(false)
  const [showDriverProfile, setShowDriverProfile] = useState(false)

  const driverName = "Edergildo"
  const profileImage = "/images/whatsapp-20image-202026-01-16-20at-2006.jpeg"

  const menuItems = [
    { icon: DollarSign, label: "Ganhos", badge: null, notification: false },
    { icon: Gift, label: "Recompensas", badge: null, notification: false },
    { icon: Users, label: "Indique um amigo", badge: null, notification: false },
    { icon: Fuel, label: "99Abastece", badge: null, notification: false },
    { icon: HelpCircle, label: "Central de Ajuda", badge: null, notification: false },
    { icon: Bell, label: "Notificações", badge: "2 não lidas", notification: false },
    { icon: GraduationCap, label: "Central de Educação", badge: null, notification: true },
    { icon: ShoppingBag, label: "Loja 99", badge: null, notification: false },
    { icon: Car, label: "Veículo", badge: null, notification: false },
    { icon: Clock, label: "Horas dirigindo", badge: null, notification: false },
  ]

  const handleMenuItemClick = (label: string) => {
    if (label === "Veículo") {
      setShowVehiclePage(true)
    }
  }

  const handleProfileClick = () => {
    setShowDriverProfile(true)
  }

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/30 z-40 transition-opacity ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
      />

      {/* Menu */}
      <div
        className={`fixed top-0 left-0 h-full w-[85%] max-w-sm bg-white z-50 shadow-2xl transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Close button */}
        <button onClick={onClose} className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center z-10">
          <X className="w-6 h-6 text-gray-500" />
        </button>

        {/* Profile Header */}
        <div className="pt-12 pb-6 px-6 border-b border-gray-100">
          {/* Profile Photo - Now clickable to open profile page */}
          <div className="flex justify-center mb-4">
            <button
              onClick={handleProfileClick}
              className="w-20 h-20 rounded-full overflow-hidden border-2 border-gray-200 hover:border-gray-400 transition-colors"
            >
              <img
                src={profileImage || "/placeholder.svg"}
                alt="Profile"
                className="w-full h-full object-cover object-top"
              />
            </button>
          </div>

          {/* Name and Rating */}
          <div className="text-center mb-4">
            <h2 className="font-bold text-lg text-gray-900">
              {driverName} ****** · 5<span className="text-yellow-500">★</span>
            </h2>
          </div>

          {/* Stats */}
          <div className="flex justify-center">
            <div className="flex items-center">
              {/* Acceptance Rate */}
              <div className="text-center px-6">
                <p className="font-bold text-lg text-gray-900">0%</p>
                <p className="text-xs text-gray-500">Taxa de</p>
                <p className="text-xs text-gray-500">Aceitação</p>
              </div>

              {/* Divider */}
              <div className="w-px h-12 bg-gray-300" />

              {/* Completion Rate */}
              <div className="text-center px-6">
                <p className="font-bold text-lg text-rose-500">0%</p>
                <p className="text-xs text-rose-500">Taxa de</p>
                <p className="text-xs text-rose-500">Finalização</p>
              </div>
            </div>
          </div>
        </div>

        {/* Menu Items */}
        <div className="py-2 overflow-y-auto" style={{ maxHeight: "calc(100vh - 280px)" }}>
          {menuItems.map((item, index) => (
            <button
              key={index}
              onClick={() => handleMenuItemClick(item.label)}
              className="w-full flex items-center justify-between px-6 py-4 hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-1">
                <span className="text-gray-900 text-base font-medium">{item.label}</span>
                {item.badge && <span className="text-sm text-rose-500 ml-2">{item.badge}</span>}
                {item.notification && <span className="w-2 h-2 bg-rose-500 rounded-full ml-2" />}
              </div>
              <ChevronRight className="w-5 h-5 text-gray-300" />
            </button>
          ))}
        </div>
      </div>

      <VehiclePage isOpen={showVehiclePage} onClose={() => setShowVehiclePage(false)} />

      <DriverProfile
        isOpen={showDriverProfile}
        onClose={() => setShowDriverProfile(false)}
        driverName={driverName}
        profileImage={profileImage}
      />
    </>
  )
}
