"use client"

import { useEffect, useRef } from "react"
import { cn } from "@/lib/utils"

function dms(value: number, pos: string, neg: string, degPad: number) {
  const hemi = value >= 0 ? pos : neg
  const v = Math.abs(value)
  const d = Math.floor(v)
  const mFloat = (v - d) * 60
  const m = Math.floor(mFloat)
  const s = (mFloat - m) * 60
  return `${hemi} ${String(d).padStart(degPad, "0")}°${String(m).padStart(2, "0")}'${s.toFixed(2).padStart(5, "0")}"`
}

/**
 * Live survey readout. Base point is Pitalito, Huila (PECVA HQ); the pointer
 * nudges the reading so it feels like a total-station display.
 */
export function CoordTicker({
  lat = 1.853611,
  lon = -76.051111,
  elevation = 1318,
  className,
}: {
  lat?: number
  lon?: number
  elevation?: number
  className?: string
}) {
  const latRef = useRef<HTMLSpanElement>(null)
  const lonRef = useRef<HTMLSpanElement>(null)
  const elRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let frame = 0
    let tx = 0
    let ty = 0
    let cx = 0
    let cy = 0
    const onMove = (e: PointerEvent) => {
      tx = e.clientX / window.innerWidth - 0.5
      ty = e.clientY / window.innerHeight - 0.5
    }
    const loop = () => {
      cx += (tx - cx) * 0.08
      cy += (ty - cy) * 0.08
      if (latRef.current) latRef.current.textContent = dms(lat - cy * 0.004, "N", "S", 2)
      if (lonRef.current) lonRef.current.textContent = dms(lon + cx * 0.004, "E", "W", 3)
      if (elRef.current) elRef.current.textContent = `${(elevation + cy * -14 + cx * 6).toFixed(1)} m`
      frame = requestAnimationFrame(loop)
    }
    window.addEventListener("pointermove", onMove, { passive: true })
    frame = requestAnimationFrame(loop)
    return () => {
      window.removeEventListener("pointermove", onMove)
      cancelAnimationFrame(frame)
    }
  }, [lat, lon, elevation])

  return (
    <div className={cn("coord-label flex flex-wrap items-center gap-x-4 gap-y-1 text-muted-foreground", className)}>
      <span className="inline-flex items-center gap-2">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-secondary" />
        <span ref={latRef}>{dms(lat, "N", "S", 2)}</span>
      </span>
      <span ref={lonRef}>{dms(lon, "E", "W", 3)}</span>
      <span>
        Z <span ref={elRef}>{elevation.toFixed(1)} m</span>
      </span>
    </div>
  )
}
