"use client"

import Link from "next/link"
import { useRef } from "react"
import { ArrowRight, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ContourBackground } from "@/components/contour-background"
import { SplitHeading } from "@/components/motion/split-heading"
import { SectionLabel } from "@/components/motion/section-label"
import { Magnetic } from "@/components/motion/magnetic"
import { Reveal } from "@/components/motion/reveal"
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap"

const features = [
  "Compensación Bowditch en tiempo real",
  "Exporta a AutoCAD (.DXF) y Excel (.CSV)",
  "MAGNA-SIRGAS Origen Único CTM12",
  "Visualizador 2D interactivo con cotas",
]

const vertices = [
  { x: 30, y: 80, label: "P5", lx: 12, ly: 84 },
  { x: 70, y: 25, label: "P1", lx: 64, ly: 17 },
  { x: 150, y: 35, label: "P2", lx: 156, ly: 30 },
  { x: 175, y: 90, label: "P3", lx: 180, ly: 96 },
  { x: 95, y: 105, label: "P4", lx: 90, ly: 117 },
]

export function ToolBanner() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      const tl = gsap.timeline({ scrollTrigger: { trigger: "[data-instrument]", start: "top 75%", once: true } })
      tl.from("[data-instrument]", { y: 40, opacity: 0, duration: 1, ease: "expo.out" })
        .fromTo("[data-poly]", { drawSVG: "0%" }, { drawSVG: "100%", duration: 1.6, ease: "power2.inOut" }, "-=0.5")
        .from("[data-poly-fill]", { opacity: 0, duration: 0.8 }, "-=0.4")
        .from("[data-vertex]", { scale: 0, transformOrigin: "center", stagger: 0.1, duration: 0.5, ease: "back.out(3)" }, "-=1.4")
        .from("[data-readout]", { y: 12, opacity: 0, stagger: 0.08, duration: 0.6, ease: "expo.out" }, "-=0.6")
    },
    { scope: ref },
  )

  return (
    <section ref={ref} id="herramienta" className="section-dark grid-bg relative overflow-hidden py-24 lg:py-32">
      <ContourBackground variant="section" tone="light" />

      <div className="container relative z-10 mx-auto px-4 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionLabel index="00">Herramienta gratuita</SectionLabel>
            <SplitHeading className="type-headline mt-6">
              Compensador de poligonales <span className="text-secondary">& exportador DXF</span>
            </SplitHeading>
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-xl leading-relaxed text-muted-foreground">
                Para topógrafos e ingenieros civiles. Compensa carteras de campo con el método de la brújula
                (Bowditch), genera cuadros de construcción, calcula superficies en hectáreas y fanegadas y
                descarga planos listos para Civil 3D y AutoCAD.
              </p>
              <ul className="mt-8 grid gap-px border border-border sm:grid-cols-2">
                {features.map((f, i) => (
                  <li key={f} className="flex items-baseline gap-3 bg-[var(--ink)] p-4 text-sm">
                    <span className="coord-label text-secondary">{String(i + 1).padStart(2, "0")}</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-10 flex flex-wrap gap-4">
                <Magnetic>
                  <Button asChild size="lg" className="h-14 rounded-full bg-secondary px-8 text-base font-semibold text-secondary-foreground hover:bg-accent">
                    <Link href="/herramientas">
                      Abrir la herramienta
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </Magnetic>
              </div>
            </Reveal>
          </div>

          {/* The "instrument" */}
          <div className="lg:col-span-6">
            <div data-instrument className="frame-ticks border border-border bg-card/95 p-6 shadow-2xl backdrop-blur-md">
              <div className="flex items-center justify-between border-b border-border pb-4">
                <div>
                  <span className="block text-sm font-semibold text-foreground">Levantamiento Finca Modelo</span>
                  <span className="coord-label text-muted-foreground">Precisión relativa 1 : 18.500</span>
                </div>
                <span className="coord-label rounded-full border border-secondary/50 bg-secondary/15 px-3 py-1 font-semibold text-secondary">
                  Cierra
                </span>
              </div>

              <div className="relative mt-5 aspect-[5/3] w-full overflow-hidden border border-border bg-black/40">
                <svg className="h-full w-full p-4" viewBox="0 0 200 125">
                  {[40, 80].map((y) => (
                    <line key={y} x1="0" y1={y} x2="200" y2={y} stroke="rgba(255,255,255,0.1)" strokeDasharray="2 2" />
                  ))}
                  {[70, 140].map((x) => (
                    <line key={x} x1={x} y1="0" x2={x} y2="125" stroke="rgba(255,255,255,0.1)" strokeDasharray="2 2" />
                  ))}
                  <polygon data-poly-fill points="30,80 70,25 150,35 175,90 95,105" fill="rgba(94,209,91,0.18)" />
                  <polygon
                    data-poly
                    points="30,80 70,25 150,35 175,90 95,105"
                    fill="none"
                    stroke="#5ED15B"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                  {vertices.map((v) => (
                    <g key={v.label} data-vertex>
                      <circle cx={v.x} cy={v.y} r="3" fill="#fff" />
                      <circle cx={v.x} cy={v.y} r="6" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="0.6" />
                      <text x={v.lx} y={v.ly} fill="#fff" fontSize="8" fontFamily="var(--font-mono)">
                        {v.label}
                      </text>
                    </g>
                  ))}
                </svg>
                <span className="coord-label absolute right-3 top-3 text-muted-foreground">CTM12 · EPSG:9377</span>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-px border border-border bg-border">
                {[
                  { k: "Superficie", v: "15.482 m²" },
                  { k: "Hectáreas", v: "1,548 ha", accent: true },
                  { k: "Fanegadas", v: "2,419" },
                ].map((r) => (
                  <div key={r.k} data-readout className="bg-[var(--ink)] p-3.5">
                    <span className="coord-label block text-muted-foreground">{r.k}</span>
                    <span className={`mt-1 block font-mono text-lg font-semibold ${r.accent ? "text-secondary" : "text-foreground"}`}>{r.v}</span>
                  </div>
                ))}
              </div>

              <Link
                href="/herramientas"
                className="group mt-5 flex items-center justify-between border border-secondary/45 bg-secondary/15 px-4 py-3 text-sm font-semibold text-secondary transition-colors hover:bg-secondary hover:text-secondary-foreground"
              >
                <span className="flex items-center gap-2">
                  <Download className="h-4 w-4" />
                  Exportación directa AutoCAD (.DXF)
                </span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
