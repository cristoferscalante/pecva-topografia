"use client"

import { useMemo, useRef } from "react"
import { contourField, type Peak } from "@/lib/contours"
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap"
import { cn } from "@/lib/utils"

interface ContourBackgroundProps {
  className?: string
  variant?: "hero" | "section" | "subtle"
  /** Draw lines tied to scroll position (scrub) instead of once on view */
  scrub?: boolean
  tone?: "brand" | "light"
}

const FIELDS: Record<NonNullable<ContourBackgroundProps["variant"]>, Peak[]> = {
  hero: [
    { cx: 760, cy: 360, rings: 14, base: 28, step: 34, seed: 11 },
    { cx: 140, cy: 860, rings: 9, base: 24, step: 30, seed: 7 },
  ],
  section: [
    { cx: 860, cy: 180, rings: 10, base: 24, step: 32, seed: 3 },
    { cx: 120, cy: 820, rings: 8, base: 20, step: 30, seed: 19 },
  ],
  subtle: [{ cx: 880, cy: 820, rings: 9, base: 30, step: 36, seed: 23 }],
}

const OPACITY = { hero: 0.5, section: 0.35, subtle: 0.25 }

/**
 * Topographic isolines that draw themselves in when the section enters the
 * viewport. Deterministic geometry (no Math.random) so SSR == client.
 */
export function ContourBackground({ className = "", variant = "section", scrub = false, tone = "brand" }: ContourBackgroundProps) {
  const ref = useRef<SVGSVGElement>(null)
  const lines = useMemo(() => contourField(FIELDS[variant]), [variant])

  useGSAP(
    () => {
      const svg = ref.current
      if (!svg || prefersReducedMotion()) return
      const paths = svg.querySelectorAll("path")
      gsap.fromTo(
        paths,
        { drawSVG: "0%" },
        {
          drawSVG: "100%",
          duration: 2.4,
          ease: "power2.inOut",
          stagger: { each: 0.06, from: "start" },
          scrollTrigger: scrub
            ? { trigger: svg.parentElement, start: "top bottom", end: "bottom top", scrub: 1 }
            : { trigger: svg.parentElement, start: "top 80%", once: true },
        },
      )
      // slow breathing drift
      gsap.to(svg, { rotate: 1.5, scale: 1.03, duration: 18, ease: "sine.inOut", yoyo: true, repeat: -1, transformOrigin: "50% 50%" })
    },
    { scope: ref, dependencies: [variant, scrub] },
  )

  const minor = tone === "light" ? "rgba(242,245,250,0.22)" : "rgba(77,104,140,0.45)"
  const major = tone === "light" ? "rgba(90,191,86,0.6)" : "rgba(76,166,73,0.7)"

  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)} aria-hidden="true">
      <svg
        ref={ref}
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1000 1000"
        preserveAspectRatio="xMidYMid slice"
        style={{ opacity: OPACITY[variant] }}
      >
        {lines.map((l) => (
          <path
            key={l.key}
            d={l.d}
            fill="none"
            stroke={l.index ? major : minor}
            strokeWidth={l.index ? 1.4 : 0.8}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
    </div>
  )
}
