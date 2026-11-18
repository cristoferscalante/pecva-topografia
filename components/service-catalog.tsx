"use client"

import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { useMemo, useState } from "react"
import {
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  FileCheck2,
  Map,
  FileText,
  Building2,
  Droplets,
  Waves,
  Route,
  Anchor,
  Satellite,
  Plane,
  Users,
} from "lucide-react"
import { servicesData, type ServiceDataEntry, SERVICE_CATEGORIES, categoryOfService } from "@/lib/services-data"
import { buildWhatsAppUrl } from "@/lib/site-config"

const iconMap = {
  map: Map,
  fileText: FileText,
  building2: Building2,
  droplets: Droplets,
  waves: Waves,
  route: Route,
  anchor: Anchor,
  satellite: Satellite,
  plane: Plane,
  users: Users,
} as const

const colorClasses = {
  primary: { bg: "bg-primary/10", border: "border-primary/20", hoverBorder: "hover:border-primary/40", text: "text-primary", solid: "bg-primary hover:bg-primary/90" },
  secondary: { bg: "bg-secondary/10", border: "border-secondary/20", hoverBorder: "hover:border-secondary/40", text: "text-secondary", solid: "bg-secondary hover:bg-secondary/90" },
  accent: { bg: "bg-accent/10", border: "border-accent/20", hoverBorder: "hover:border-accent/40", text: "text-accent", solid: "bg-accent hover:bg-accent/90" },
} as const

function categoryOf(slug: string) {
  return categoryOfService(slug)?.id ?? "otros"
}

export function ServiceCard({ service, index, animated = true }: { service: ServiceDataEntry; index: number; animated?: boolean }) {
  const colors = colorClasses[service.color]
  const Icon = iconMap[service.iconKey]
  const category = categoryOfService(service.slug)
  const number = String(servicesData.findIndex((s) => s.slug === service.slug) + 1).padStart(2, "0")

  function onPointerMove(e: React.PointerEvent<HTMLElement>) {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`)
  }

  return (
    <motion.article
      layout={animated}
      initial={animated ? { opacity: 0, y: 24 } : false}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.45, delay: index * 0.03, ease: [0.16, 1, 0.3, 1] }}
      onPointerMove={onPointerMove}
      className="group frame-ticks relative flex h-full flex-col overflow-hidden rounded-none border border-border bg-card p-6 transition-colors duration-500 hover:border-secondary/50"
    >
      {/* pointer spotlight */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: "radial-gradient(420px circle at var(--mx) var(--my), color-mix(in oklch, var(--secondary) 10%, transparent), transparent 60%)" }}
      />

      <div className="relative mb-8 flex items-start justify-between">
        <span className="coord-label text-muted-foreground">
          {number} <span className="mx-1 text-border">/</span> {category?.label}
        </span>
        <div className={`flex h-11 w-11 items-center justify-center rounded-full ${colors.bg} transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110`}>
          <Icon className={`h-5 w-5 ${colors.text}`} />
        </div>
      </div>

      <h3 className="relative mb-3 text-xl font-semibold leading-tight tracking-tight text-foreground">
        <Link href={`/servicios/${service.slug}`} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
          {service.title}
        </Link>
      </h3>
      <p className="relative mb-6 flex-grow text-sm leading-relaxed text-muted-foreground line-clamp-3">
        {service.shortDescription}
      </p>

      <div className="relative mb-6 flex flex-wrap gap-1.5">
        {service.highlights.slice(0, 2).map((item) => (
          <span
            key={item}
            className="inline-flex items-center gap-1 rounded-full border border-border bg-background/60 px-2.5 py-1 text-[11px] font-medium text-foreground"
          >
            <CheckCircle2 className={`h-3 w-3 ${colors.text}`} />
            {item}
          </span>
        ))}
        <span className="inline-flex items-center gap-1 rounded-full border border-border bg-background/60 px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
          <FileCheck2 className="h-3 w-3" />
          {service.deliverables.length} entregables
        </span>
      </div>

      <div className="relative z-10 mt-auto flex items-center gap-2 border-t border-border/60 pt-4">
        <Link
          href={`/servicios/${service.slug}`}
          className="flex flex-1 items-center justify-between gap-1.5 px-1 py-2 text-sm font-semibold text-foreground transition-colors hover:text-secondary"
        >
          Ver detalle
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
        <a
          href={buildWhatsAppUrl(`Hola PECVA, quiero cotizar el servicio de: ${service.title}`)}
          target="_blank"
          rel="noopener noreferrer"
          className={`flex items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-bold text-white shadow-sm transition-all ${colors.solid}`}
        >
          <MessageCircle className="h-3.5 w-3.5" />
          Cotizar
        </a>
      </div>
    </motion.article>
  )
}

export function ServiceCatalog({ className = "" }: { className?: string }) {
  const [activeCategory, setActiveCategory] = useState<string>("todos")

  const filtered = useMemo(() => {
    if (activeCategory === "todos") return servicesData
    return servicesData.filter((s) => categoryOf(s.slug) === activeCategory)
  }, [activeCategory])

  return (
    <div className={className}>
      <div className="mb-10 flex flex-wrap items-center gap-2 border-b border-border pb-6">
        {[{ id: "todos", label: `Todos (${servicesData.length})` }, ...SERVICE_CATEGORIES.map((c) => ({ id: c.id, label: `${c.label} (${c.slugs.length})` }))].map(
          (cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                activeCategory === cat.id ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {activeCategory === cat.id && (
                <motion.span
                  layoutId="activeServiceCategory"
                  className="absolute inset-0 rounded-full bg-primary"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10">{cat.label}</span>
            </button>
          )
        )}
      </div>

      <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {filtered.map((service, index) => (
            <ServiceCard key={service.slug} service={service} index={index} />
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}
