"use client"

import { useEffect, useState } from "react"

interface SplashScreenProps {
  onFinish: () => void
}

export default function SplashScreen({ onFinish }: SplashScreenProps) {
  const [animationPhase, setAnimationPhase] = useState(0)

  useEffect(() => {
    // Phase 1: Logo appears with scale animation
    const timer1 = setTimeout(() => setAnimationPhase(1), 100)
    // Phase 2: Text fades in
    const timer2 = setTimeout(() => setAnimationPhase(2), 600)
    // Phase 3: Finish and transition to app
    const timer3 = setTimeout(() => onFinish(), 2500)

    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
      clearTimeout(timer3)
    }
  }, [onFinish])

  return (
    <div className="fixed inset-0 z-[100] bg-[#F5A623] flex flex-col items-center justify-center">
      {/* Logo Container */}
      <div className="flex flex-col items-center justify-center flex-1">
        {/* Logo Circle */}
        <div
          className={`w-32 h-32 bg-white rounded-full flex items-center justify-center shadow-lg transition-all duration-500 ease-out ${
            animationPhase >= 1 ? "scale-100 opacity-100" : "scale-50 opacity-0"
          }`}
        >
          {/* 99 Logo */}
          <svg viewBox="0 0 100 100" className="w-20 h-20">
            <text
              x="50"
              y="65"
              textAnchor="middle"
              className="fill-[#F5A623] font-bold"
              style={{ fontSize: "48px", fontFamily: "Arial, sans-serif" }}
            >
              99
            </text>
          </svg>
        </div>

        {/* 99 Motorista Text */}
        <p
          className={`mt-4 text-2xl text-white/90 font-light tracking-wide transition-all duration-500 ${
            animationPhase >= 2 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          99 Motorista
        </p>
      </div>

      {/* Bottom Text */}
      <p
        className={`mb-12 text-sm text-white/70 font-light transition-all duration-500 ${
          animationPhase >= 2 ? "opacity-100" : "opacity-0"
        }`}
      >
        99 Motorista
      </p>

      {/* Loading Animation */}
      <div
        className={`absolute bottom-24 transition-all duration-500 ${
          animationPhase >= 2 ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="flex gap-1">
          <div className="w-2 h-2 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
          <div className="w-2 h-2 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
          <div className="w-2 h-2 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
        </div>
      </div>
    </div>
  )
}
