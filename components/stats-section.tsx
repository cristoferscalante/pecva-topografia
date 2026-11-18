"use client"

import { Compass, Shield, Zap, HeartHandshake } from "lucide-react"
import { motion } from "framer-motion"
import { ContourBackground } from "@/components/contour-background"
import { Counter } from "@/components/motion/counter"
import { SplitHeading } from "@/components/motion/split-heading"
import { SectionLabel } from "@/components/motion/section-label"
import { revealEase } from "@/components/motion/reveal"
import { servicesData } from "@/lib/services-data"
import { citiesData } from "@/lib/cities-data"

const figures = [
  { value: 15, prefix: "+", suffix: "", label: "Años de experiencia en campo" },
  { value: 2, prefix: "±", suffix: " mm", label: "Precisión con GPS RTK" },
  { value: servicesData.length, prefix: "", suffix: "", label: "Líneas de servicio especializadas" },
  { value: citiesData.length, prefix: "", suffix: "", label: "Ciudades con cobertura dedicada" },
]

const values = [
  {
    icon: Compass,
    title: "Precisión absoluta",
    description:
      "Cada medición cuenta. Tecnología de última generación para garantizar resultados exactos en todos los levantamientos.",
  },
  {
    icon: Shield,
    title: "Confianza y respaldo",
    description:
      "Profesionales certificados respaldan cada proyecto con años de experiencia en el sector topográfico colombiano.",
  },
  {
    icon: Zap,
    title: "Agilidad en entregas",
    description: "Trabajamos con eficiencia sin comprometer la calidad, porque el tiempo de su obra importa.",
  },
  {
    icon: HeartHandshake,
    title: "Compromiso total",
    description: "Desde la primera consulta hasta la entrega final, acompañamos a nuestros clientes en cada paso.",
  },
]

export function StatsSection() {
  return (
    <section className="section-dark relative overflow-hidden py-24 lg:py-32">
      <ContourBackground variant="section" tone="light" scrub />

      <div className="container relative z-10 mx-auto px-4 lg:px-8">
        {/* Figures */}
        <div className="grid grid-cols-2 border-y border-border lg:grid-cols-4">
          {figures.map((f, i) => (
            <div key={f.label} className={`py-8 pr-4 ${i % 2 === 1 ? "border-l border-border pl-6" : ""} ${i > 0 ? "lg:border-l lg:border-border lg:pl-8" : ""}`}>
              <Counter
                value={f.value}
                prefix={f.prefix}
                suffix={f.suffix}
                className="block font-mono text-5xl font-medium tracking-tighter md:text-6xl lg:text-7xl"
              />
              <span className="coord-label mt-3 block text-muted-foreground">{f.label}</span>
            </div>
          ))}
        </div>

        {/* Values: sticky title + list */}
        <div className="mt-24 grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <SectionLabel index="02">Por qué elegirnos</SectionLabel>
              <SplitHeading className="type-headline mt-6">Experiencia que marca la diferencia</SplitHeading>
              <p className="mt-6 max-w-md text-muted-foreground">
                Conocimiento técnico, tecnología avanzada y un equipo comprometido para ofrecer soluciones
                topográficas integrales.
              </p>
            </div>
          </div>

          <ol className="lg:col-span-7">
            {values.map((v, i) => (
              <motion.li
                key={v.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-120px" }}
                transition={{ duration: 0.9, ease: revealEase }}
                className="group grid grid-cols-[auto_1fr] gap-6 border-t border-border py-10 last:border-b"
              >
                <span className="coord-label pt-2 text-secondary">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <div className="flex items-center gap-4">
                    <v.icon className="h-6 w-6 text-secondary transition-transform duration-500 group-hover:rotate-12" />
                    <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">{v.title}</h3>
                  </div>
                  <p className="mt-4 max-w-lg leading-relaxed text-muted-foreground">{v.description}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
