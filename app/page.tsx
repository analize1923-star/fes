"use client"

import { useState } from "react"
import DriverApp from "@/components/driver-app"
import SplashScreen from "@/components/splash-screen"

export default function Home() {
  const [showSplash, setShowSplash] = useState(true)

  return (
    <>
      {showSplash && <SplashScreen onFinish={() => setShowSplash(false)} />}
      <DriverApp />
    </>
  )
}
