"use client"

import { ReactLenis, type LenisRef } from "lenis/react"
import { useEffect, useRef, useState, type ReactNode } from "react"
import { usePathname } from "next/navigation"
import { gsap, ScrollTrigger } from "@/lib/gsap"

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<LenisRef>(null)
  const [enabled, setEnabled] = useState(false)
  const pathname = usePathname()

  // Reset to top and re-measure triggers on client-side navigation
  useEffect(() => {
    const lenis = lenisRef.current?.lenis
    if (!window.location.hash) lenis?.scrollTo(0, { immediate: true, force: true })
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 300)
    return () => window.clearTimeout(id)
  }, [pathname])

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setEnabled(!mq.matches)
    update()
    mq.addEventListener("change", update)
    return () => mq.removeEventListener("change", update)
  }, [])

  useEffect(() => {
    if (!enabled) return
    const lenis = lenisRef.current?.lenis
    if (!lenis) return

    lenis.on("scroll", ScrollTrigger.update)
    const tick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      lenis.off("scroll", ScrollTrigger.update)
      gsap.ticker.remove(tick)
    }
  }, [enabled])

  if (!enabled) return <>{children}</>

  return (
    <ReactLenis root ref={lenisRef} options={{ autoRaf: false, lerp: 0.1, anchors: { offset: -80 } }}>
      {children}
    </ReactLenis>
  )
}
