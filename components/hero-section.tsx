"use client"

import dynamic from "next/dynamic"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, ArrowDownRight, MessageSquare } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { ContourBackground } from "@/components/contour-background"
import { SplitHeading } from "@/components/motion/split-heading"
import { Magnetic } from "@/components/motion/magnetic"
import { CoordTicker } from "@/components/motion/coord-ticker"
import { revealEase } from "@/components/motion/reveal"
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap"

const TerrainCanvas = dynamic(() => import("@/components/hero/terrain-canvas"), { ssr: false })

const specs = [
  { value: "± 2 mm", label: "Precisión GPS RTK" },
  { value: "+15", label: "Años en campo" },
  { value: "MAGNA", label: "SIRGAS · Origen nacional" },
  { value: "RPAS", label: "Fotogrametría con drones" },
]

function useCanRender3D() {
  const [ok, setOk] = useState(false)
  useEffect(() => {
    let webgl = false
    try {
      const c = document.createElement("canvas")
      webgl = !!(c.getContext("webgl2") || c.getContext("webgl"))
    } catch {
      webgl = false
    }
    if (!webgl) return
    const wide = window.matchMedia("(min-width: 768px)")
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    // once enabled, stay enabled (avoid tearing down the GL context on resize)
    const update = () => setOk((prev) => prev || (wide.matches && !reduced.matches))
    update()
    wide.addEventListener("change", update)
    reduced.addEventListener("change", update)
    return () => {
      wide.removeEventListener("change", update)
      reduced.removeEventListener("change", update)
    }
  }, [])
  return ok
}

export function HeroSection() {
  const ref = useRef<HTMLElement>(null)
  const can3D = useCanRender3D()

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      // Content drifts up and fades as the hero scrolls away
      gsap.to("[data-hero-content]", {
        yPercent: -12,
        opacity: 0.2,
        ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true },
      })
    },
    { scope: ref },
  )

  return (
    <section ref={ref} id="inicio" className="grid-bg relative flex min-h-[100svh] flex-col overflow-hidden bg-background">
      {/* Terrain: WebGL on capable desktops, SVG isolines elsewhere */}
      {can3D ? (
        <motion.div
          className="absolute inset-0 md:left-[28%]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2.2, delay: 0.3 }}
        >
          <TerrainCanvas className="h-full w-full" />
        </motion.div>
      ) : (
        <ContourBackground variant="hero" />
      )}

      {/* Readability wash behind the copy */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent md:via-background/60" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />

      <div data-hero-content className="relative z-10 container mx-auto flex flex-1 flex-col px-4 pb-10 pt-28 lg:px-8 lg:pt-32">
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: revealEase }}
          className="flex flex-wrap items-center justify-between gap-4 border-b border-border/70 pb-4"
        >
          <span className="coord-label text-secondary">PECVA · Estudios topográficos · Colombia</span>
          <CoordTicker />
        </motion.div>

        <div className="flex flex-1 flex-col justify-center py-12 lg:py-16">
          <SplitHeading as="h1" immediate delay={0.15} className="type-display max-w-5xl text-foreground">
            Precisión que <span className="text-secondary">define</span> territorios
          </SplitHeading>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.7, ease: revealEase }}
            className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl"
          >
            Levantamientos topográficos, georreferenciación y fotogrametría con drones para
            proyectos de ingeniería en todo el país.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.85, ease: revealEase }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Magnetic>
              <Button asChild size="lg" className="group h-14 rounded-full bg-foreground px-8 text-base text-background hover:bg-primary">
                <Link href="#servicios">
                  Ver servicios
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Button>
            </Magnetic>
            <Magnetic>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="group h-14 rounded-full border-foreground/20 bg-background/60 px-8 text-base backdrop-blur hover:border-secondary hover:bg-secondary hover:text-secondary-foreground"
              >
                <Link href="#contacto">
                  <MessageSquare className="mr-2 h-4 w-4" />
                  Solicitar cotización
                </Link>
              </Button>
            </Magnetic>
          </motion.div>
        </div>

        {/* Survey data strip */}
        <motion.dl
          initial="hidden"
          animate="visible"
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08, delayChildren: 1 } } }}
          className="grid grid-cols-2 border-t border-border/70 md:grid-cols-4"
        >
          {specs.map((s, i) => (
            <motion.div
              key={s.label}
              variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: revealEase } } }}
              className={`flex flex-col gap-1 py-5 pr-4 ${i > 0 ? "md:border-l md:border-border/70 md:pl-6" : ""} ${i % 2 === 1 ? "border-l border-border/70 pl-4 md:pl-6" : ""}`}
            >
              <dt className="coord-label order-2 text-muted-foreground">{s.label}</dt>
              <dd className="order-1 font-mono text-2xl font-medium tracking-tight text-foreground md:text-3xl">{s.value}</dd>
            </motion.div>
          ))}
        </motion.dl>
      </div>

      <Link
        href="#herramienta"
        aria-label="Bajar"
        className="coord-label absolute bottom-6 right-6 z-10 hidden items-center gap-2 text-muted-foreground transition-colors hover:text-secondary lg:flex"
      >
        Scroll <ArrowDownRight className="h-4 w-4" />
      </Link>
    </section>
  )
}
