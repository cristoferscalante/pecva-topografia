"use client"

import Image from "next/image"
import { useRef } from "react"
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap"

/** Image that unmasks (clip-path) on view and drifts with scroll. */
export function RevealImage({ src, alt, className = "", sizes, priority = false }: { src: string; alt: string; className?: string; sizes?: string; priority?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.fromTo(
        ref.current,
        { clipPath: "inset(12% 12% 12% 12%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.4,
          ease: "expo.out",
          scrollTrigger: { trigger: ref.current, start: "top 85%", once: true },
        },
      )
      gsap.fromTo(
        "[data-parallax]",
        { yPercent: -6 },
        { yPercent: 6, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } },
      )
    },
    { scope: ref },
  )

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <div data-parallax className="absolute -inset-y-[8%] inset-x-0">
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105" />
      </div>
    </div>
  )
}
