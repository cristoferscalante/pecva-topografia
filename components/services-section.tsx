"use client"

import Link from "next/link"
import { useRef } from "react"
import { ArrowRight } from "lucide-react"
import { ServiceCard } from "@/components/service-catalog"
import { SplitHeading } from "@/components/motion/split-heading"
import { SectionLabel } from "@/components/motion/section-label"
import { Reveal } from "@/components/motion/reveal"
import { servicesData } from "@/lib/services-data"
import { gsap, useGSAP } from "@/lib/gsap"

/**
 * Home services: a horizontal track pinned to the viewport on desktop
 * (vertical scroll drives it), native swipe with snap on touch screens.
 */
export function ServicesSection() {
  const section = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const progress = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const el = track.current!
        const distance = () => Math.max(0, el.scrollWidth - el.clientWidth)
        if (distance() <= 0) return
        gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (progress.current) progress.current.style.transform = `scaleX(${self.progress})`
            },
          },
        })
      })
      return () => mm.revert()
    },
    { scope: section },
  )

  return (
    <section ref={section} id="servicios" className="relative overflow-hidden border-t border-border bg-muted/40 lg:flex lg:h-[100svh] lg:flex-col lg:justify-center">
      <div className="container mx-auto px-4 pb-10 pt-24 lg:px-8 lg:pb-12 lg:pt-28">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <SectionLabel index="01">Servicios</SectionLabel>
            <SplitHeading className="type-headline mt-6 text-foreground">
              Soluciones topográficas para cada etapa de su proyecto
            </SplitHeading>
          </div>
          <Reveal delay={0.2} className="max-w-sm">
            <p className="text-muted-foreground">
              Desde el levantamiento inicial hasta el control de obra, con equipos calibrados y profesionales
              matriculados ante el CPNT.
            </p>
            <Link href="/servicios" className="group mt-4 inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-secondary">
              Ver catálogo completo
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </div>

      <div className="lg:overflow-hidden">
        <div
          ref={track}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-6 [scrollbar-width:none] lg:snap-none lg:overflow-visible lg:px-[max(2rem,calc((100vw-1400px)/2+2rem))] lg:pb-0"
        >
          {servicesData.map((service, i) => (
            <div key={service.slug} className="w-[82vw] shrink-0 snap-start sm:w-[360px] lg:w-[380px]">
              <ServiceCard service={service} index={i} animated={false} />
            </div>
          ))}
        </div>
      </div>

      <div className="container mx-auto hidden px-4 pt-10 lg:block lg:px-8">
        <div className="flex items-center gap-4">
          <span className="coord-label text-muted-foreground">00</span>
          <div className="h-px flex-1 bg-border">
            <div ref={progress} className="h-px origin-left scale-x-0 bg-secondary" />
          </div>
          <span className="coord-label text-muted-foreground">{String(servicesData.length).padStart(2, "0")}</span>
        </div>
      </div>
    </section>
  )
}
