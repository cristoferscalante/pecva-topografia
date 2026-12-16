"use client"

import { ReactLenis, useLenis } from "lenis/react"
import { useEffect, useState, type ReactNode } from "react"
import { usePathname } from "next/navigation"
import { gsap, ScrollTrigger } from "@/lib/gsap"

function LenisGsapBridge() {
  const lenis = useLenis()
  const pathname = usePathname()

  // Sync Lenis animation frame with GSAP ticker + ScrollTrigger once instance is ready
  useEffect(() => {
    if (!lenis) return

    lenis.on("scroll", ScrollTrigger.update)
    const tick = (time: number) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      lenis.off("scroll", ScrollTrigger.update)
      gsap.ticker.remove(tick)
    }
  }, [lenis])

  // Reset to top and re-measure ScrollTriggers on client-side navigation
  useEffect(() => {
    if (!window.location.hash) {
      if (lenis) {
        lenis.scrollTo(0, { immediate: true, force: true })
      } else {
        window.scrollTo(0, 0)
      }
    }
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 250)
    return () => window.clearTimeout(id)
  }, [pathname, lenis])

  return null
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setReducedMotion(mq.matches)
    update()
    mq.addEventListener("change", update)
    return () => mq.removeEventListener("change", update)
  }, [])

  return (
    <ReactLenis
      root
      autoRaf={false}
      options={{
        autoRaf: false,
        lerp: reducedMotion ? 1 : 0.1,
        smoothWheel: !reducedMotion,
        anchors: { offset: -80 },
      }}
    >
      <LenisGsapBridge />
      {children}
    </ReactLenis>
  )
}
