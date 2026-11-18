"use client"

import { useRef } from "react"
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap"

type CounterProps = {
  value: number
  prefix?: string
  suffix?: string
  decimals?: number
  className?: string
}

/** Number that counts up when scrolled into view. SSR renders the final value. */
export function Counter({ value, prefix = "", suffix = "", decimals = 0, className }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const format = (n: number) => `${prefix}${n.toLocaleString("es-CO", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${suffix}`

  useGSAP(
    () => {
      const el = ref.current
      if (!el || prefersReducedMotion()) return
      const state = { n: 0 }
      el.textContent = format(0)
      gsap.to(state, {
        n: value,
        duration: 2.2,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
        onUpdate: () => {
          el.textContent = format(state.n)
        },
      })
    },
    { scope: ref, dependencies: [value] },
  )

  return (
    <span ref={ref} className={className} style={{ fontVariantNumeric: "tabular-nums" }}>
      {format(value)}
    </span>
  )
}
