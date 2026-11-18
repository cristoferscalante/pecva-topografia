"use client"

import { motion, useMotionValue, useSpring } from "framer-motion"
import { useRef, type ReactNode, type MouseEvent } from "react"

/** Pulls its child toward the pointer. Pointer-only; no effect on touch. */
export function Magnetic({ children, strength = 0.3, className }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 18, mass: 0.4 })
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 18, mass: 0.4 })

  function onMove(e: MouseEvent<HTMLDivElement>) {
    if (e.nativeEvent instanceof PointerEvent && e.nativeEvent.pointerType === "touch") return
    const r = ref.current?.getBoundingClientRect()
    if (!r) return
    x.set((e.clientX - (r.left + r.width / 2)) * strength)
    y.set((e.clientY - (r.top + r.height / 2)) * strength)
  }

  function onLeave() {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} style={{ x, y }} className={className ?? "inline-block"}>
      {children}
    </motion.div>
  )
}
