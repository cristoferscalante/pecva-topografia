"use client"

import { useRef } from "react"
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap"

/** Vertical numbered steps; the guide line fills as the list scrolls through. */
export function ProcessTimeline({ steps }: { steps: string[] }) {
  const ref = useRef<HTMLOListElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.fromTo(
        "[data-fill]",
        { scaleY: 0 },
        { scaleY: 1, ease: "none", scrollTrigger: { trigger: ref.current, start: "top 75%", end: "bottom 55%", scrub: 0.6 } },
      )
      gsap.utils.toArray<HTMLElement>("[data-step]").forEach((el) => {
        gsap.from(el, {
          opacity: 0.25,
          x: 12,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 75%", toggleActions: "play none none reverse" },
        })
      })
    },
    { scope: ref },
  )

  return (
    <ol ref={ref} className="relative mt-6 space-y-6 pl-8">
      <span className="absolute bottom-1 left-[11px] top-1 w-px bg-border" aria-hidden="true" />
      <span data-fill className="absolute bottom-1 left-[11px] top-1 w-px origin-top bg-secondary" aria-hidden="true" />
      {steps.map((item, index) => (
        <li key={item} data-step className="relative text-sm text-muted-foreground">
          <span className="absolute -left-8 flex h-6 w-6 items-center justify-center rounded-full border border-secondary bg-background font-mono text-[10px] text-secondary">
            {index + 1}
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ol>
  )
}
