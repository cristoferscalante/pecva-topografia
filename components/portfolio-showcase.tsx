"use client"

import Image from "next/image"
import { useCallback, useEffect, useMemo, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useLenis } from "lenis/react"
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Calendar,
  Camera,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Expand,
  MapPin,
  MessageCircle,
  Search,
  Sparkles,
  X,
} from "lucide-react"
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_CLIENTS,
  PORTFOLIO_MUNICIPALITIES,
  getCategoryMeta,
  portfolioProjects,
  type PortfolioCategoryId,
  type PortfolioProject,
} from "@/lib/portfolio-data"
import { buildWhatsAppUrl } from "@/lib/site-config"
import { ContourBackground } from "@/components/contour-background"
import { SectionLabel } from "@/components/motion/section-label"
import { SplitHeading } from "@/components/motion/split-heading"

function ProjectCard({
  project,
  index,
  onSelect,
}: {
  project: PortfolioProject
  index: number
  onSelect: (project: PortfolioProject) => void
}) {
  const category = getCategoryMeta(project.category)
  const realCount = project.photos.filter((p) => !p.isIllustrative).length

  function onPointerMove(e: React.PointerEvent<HTMLElement>) {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`)
  }

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.03, 0.3), ease: [0.16, 1, 0.3, 1] }}
      onPointerMove={onPointerMove}
      onClick={() => onSelect(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault()
          onSelect(project)
        }
      }}
      className="group frame-ticks relative flex h-full cursor-pointer flex-col overflow-hidden border border-border bg-card transition-colors duration-500 hover:border-secondary/60 focus-visible:outline-2 focus-visible:outline-secondary"
    >
      {/* Pointer radial spotlight */}
      <div
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(420px circle at var(--mx) var(--my), color-mix(in oklch, var(--secondary) 10%, transparent), transparent 60%)",
        }}
      />

      {/* Cover Image */}
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-[var(--ink)]">
        <Image
          src={project.coverImage}
          alt={`${project.title} — ${project.municipality}, ${project.department}`}
          fill
          sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />

        {/* Top badges */}
        <div className="absolute left-3 right-3 top-3 flex items-center justify-between gap-2">
          <span className="coord-label border border-white/20 bg-black/70 px-2.5 py-1 text-white backdrop-blur-md">
            {project.id} / 25
          </span>
          <span className="inline-flex items-center gap-1.5 border border-white/20 bg-black/70 px-2.5 py-1 font-mono text-[11px] font-medium text-white backdrop-blur-md">
            <Camera className="h-3 w-3 text-[#5ED15B]" />
            {realCount > 0 ? `${realCount} ${realCount === 1 ? "foto real" : "fotos reales"}` : "Ficha técnica"}
          </span>
        </div>

        {/* Bottom location strip */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 text-xs text-white">
          <span className="inline-flex items-center gap-1.5 font-medium drop-shadow">
            <MapPin className="h-3.5 w-3.5 text-[#5ED15B]" />
            {project.municipality}, {project.department}
          </span>
          <span className="font-mono text-[11px] text-white/85">{project.period}</span>
        </div>
      </div>

      {/* Body */}
      <div className="relative z-20 flex flex-1 flex-col p-6">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="coord-label text-secondary">{category.shortLabel}</span>
          <span className="font-mono text-[11px] text-muted-foreground">{project.coords}</span>
        </div>

        <h3 className="text-lg font-semibold leading-snug tracking-tight text-foreground transition-colors group-hover:text-secondary">
          {project.title}
        </h3>

        {project.client ? (
          <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-primary">
            <Building2 className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{project.client}</span>
          </p>
        ) : null}

        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted-foreground">{project.summary}</p>

        {/* Activities preview */}
        <ul className="mt-4 space-y-1.5 border-t border-border/70 pt-4">
          {project.activities.slice(0, 2).map((act) => (
            <li key={act} className="flex items-start gap-2 text-xs text-muted-foreground">
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-secondary" />
              <span className="line-clamp-1">{act}</span>
            </li>
          ))}
          {project.activities.length > 2 && (
            <li className="pl-5 font-mono text-[11px] font-medium text-secondary">
              +{project.activities.length - 2} actividades documentadas
            </li>
          )}
        </ul>

        {/* Disciplines */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.disciplines.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-border bg-muted/60 px-2.5 py-0.5 text-[11px] font-medium text-foreground"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Footer CTA */}
        <div className="mt-auto flex items-center justify-between border-t border-border/70 pt-4 text-sm font-semibold text-foreground transition-colors group-hover:text-secondary">
          <span>Ver ficha y evidencias</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </div>
      </div>
    </motion.article>
  )
}

function ProjectDossierModal({
  project,
  onClose,
  onNavigateProject,
}: {
  project: PortfolioProject
  onClose: () => void
  onNavigateProject: (delta: number) => void
}) {
  const lenis = useLenis()
  const [photoIdx, setPhotoIdx] = useState(0)
  const [fullscreen, setFullscreen] = useState(false)

  useEffect(() => {
    setPhotoIdx(0)
    setFullscreen(false)
  }, [project.slug])

  useEffect(() => {
    lenis?.stop()
    const prevOverflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = "hidden"
    return () => {
      lenis?.start()
      document.documentElement.style.overflow = prevOverflow
    }
  }, [lenis])

  const totalPhotos = project.photos.length
  const currentPhoto = project.photos[photoIdx] ?? project.photos[0]

  const prevPhoto = useCallback(() => {
    setPhotoIdx((i) => (i - 1 + totalPhotos) % totalPhotos)
  }, [totalPhotos])

  const nextPhoto = useCallback(() => {
    setPhotoIdx((i) => (i + 1) % totalPhotos)
  }, [totalPhotos])

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        if (fullscreen) setFullscreen(false)
        else onClose()
      } else if (e.key === "ArrowLeft") {
        prevPhoto()
      } else if (e.key === "ArrowRight") {
        nextPhoto()
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [fullscreen, onClose, prevPhoto, nextPhoto])

  const category = getCategoryMeta(project.category)
  const quoteUrl = buildWhatsAppUrl(
    `Hola PECVA, vi el proyecto "${project.title}" (${project.municipality}) en su portafolio virtual y deseo cotizar un estudio topográfico similar.`,
  )

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 p-3 backdrop-blur-md sm:p-6"
    >
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.98 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        data-lenis-prevent
        className="frame-ticks relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden border border-border bg-card shadow-2xl"
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 border-b border-border bg-muted/40 px-4 py-3 sm:px-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="coord-label text-secondary">FICHA DE PROYECTO · {project.id} / 25</span>
            <span className="hidden text-border sm:inline">|</span>
            <span className="coord-label hidden text-muted-foreground sm:inline">{category.label}</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onNavigateProject(-1)}
              className="inline-flex h-9 items-center gap-1 rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground transition-colors hover:border-secondary hover:text-secondary"
              aria-label="Proyecto anterior"
            >
              <ChevronLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Anterior</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigateProject(1)}
              className="inline-flex h-9 items-center gap-1 rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground transition-colors hover:border-secondary hover:text-secondary"
              aria-label="Siguiente proyecto"
            >
              <span className="hidden sm:inline">Siguiente</span>
              <ChevronRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-secondary hover:bg-secondary hover:text-secondary-foreground"
              aria-label="Cerrar ficha"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Main Split Content */}
        <div
          data-lenis-prevent
          className="grid flex-1 overflow-y-auto lg:grid-cols-[1.15fr_0.85fr] lg:overflow-hidden"
        >
          {/* Left: Evidence Gallery */}
          <div className="section-dark flex flex-col border-b border-border lg:border-b-0 lg:border-r">
            <div className="relative flex min-h-[300px] flex-1 items-center justify-center bg-black/50 sm:min-h-[420px]">
              <Image
                key={currentPhoto.src}
                src={currentPhoto.src}
                alt={currentPhoto.caption}
                fill
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="object-contain p-2 sm:p-4"
                priority
              />

              {/* Photo overlay badges */}
              <div className="absolute left-3 top-3 flex items-center gap-2">
                <span className="coord-label rounded-full border border-white/20 bg-black/75 px-3 py-1 text-white backdrop-blur-md">
                  {photoIdx + 1} / {totalPhotos}
                </span>
                <span
                  className={`coord-label rounded-full border px-3 py-1 backdrop-blur-md ${
                    currentPhoto.isIllustrative
                      ? "border-amber-400/40 bg-black/75 text-amber-300"
                      : "border-secondary/50 bg-black/75 text-secondary"
                  }`}
                >
                  {currentPhoto.isIllustrative ? "Portada referencial" : "Evidencia real de campo"}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setFullscreen(true)}
                className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white backdrop-blur-md transition-colors hover:border-secondary hover:text-secondary"
                aria-label="Ampliar fotografía"
                title="Ampliar fotografía"
              >
                <Expand className="h-4 w-4" />
              </button>

              {totalPhotos > 1 && (
                <>
                  <button
                    type="button"
                    onClick={prevPhoto}
                    className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white backdrop-blur-md transition-colors hover:border-secondary hover:bg-secondary hover:text-secondary-foreground"
                    aria-label="Foto anterior"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={nextPhoto}
                    className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white backdrop-blur-md transition-colors hover:border-secondary hover:bg-secondary hover:text-secondary-foreground"
                    aria-label="Foto siguiente"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {/* Caption + Thumbnails */}
            <div className="border-t border-border bg-[var(--ink)] p-4">
              <p className="text-xs text-muted-foreground">{currentPhoto.caption}</p>
              {totalPhotos > 1 && (
                <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                  {project.photos.map((photo, idx) => (
                    <button
                      key={photo.src}
                      type="button"
                      onClick={() => setPhotoIdx(idx)}
                      className={`relative h-14 w-20 shrink-0 overflow-hidden border transition-all ${
                        idx === photoIdx
                          ? "border-secondary ring-2 ring-secondary/50"
                          : "border-border opacity-65 hover:opacity-100"
                      }`}
                    >
                      <Image src={photo.src} alt={photo.caption} fill sizes="80px" className="object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right: Technical Dossier */}
          <div data-lenis-prevent className="flex flex-col overflow-y-auto p-6 sm:p-8">
            <h2 className="text-2xl font-bold leading-tight tracking-tight text-foreground sm:text-3xl">
              {project.title}
            </h2>

            {/* Key metadata grid */}
            <dl className="mt-5 grid grid-cols-1 gap-3 border-y border-border py-4 sm:grid-cols-2">
              {project.client ? (
                <div className="sm:col-span-2">
                  <dt className="coord-label text-muted-foreground">Cliente / Contratante</dt>
                  <dd className="mt-1 flex items-center gap-2 text-sm font-semibold text-foreground">
                    <Building2 className="h-4 w-4 text-secondary" />
                    {project.client}
                  </dd>
                </div>
              ) : null}
              <div>
                <dt className="coord-label text-muted-foreground">Ubicación</dt>
                <dd className="mt-1 flex items-center gap-1.5 text-sm font-medium text-foreground">
                  <MapPin className="h-4 w-4 text-secondary" />
                  {project.municipality}, {project.department}
                </dd>
                <span className="mt-0.5 block pl-5 font-mono text-[11px] text-muted-foreground">{project.coords}</span>
              </div>
              <div>
                <dt className="coord-label text-muted-foreground">Periodo documentado</dt>
                <dd className="mt-1 flex items-center gap-1.5 text-sm font-medium text-foreground">
                  <Calendar className="h-4 w-4 text-secondary" />
                  {project.period}
                </dd>
              </div>
            </dl>

            {/* Disciplines */}
            <div className="mt-5 flex flex-wrap gap-2">
              {project.disciplines.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-secondary/30 bg-secondary/10 px-3 py-1 text-xs font-semibold text-secondary"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Activities */}
            <div className="mt-6 flex-1">
              <h3 className="coord-label mb-3 text-muted-foreground">
                Actividades técnicas ejecutadas ({project.activities.length})
              </h3>
              <ul className="space-y-2.5">
                {project.activities.map((activity, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground">
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-secondary" />
                    <span>{activity}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA */}
            <div className="mt-8 border-t border-border pt-5">
              <a
                href={quoteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#15803D] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#166534]"
              >
                <MessageCircle className="h-4 w-4" />
                Cotizar un proyecto similar por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Fullscreen Zoom Overlay */}
      <AnimatePresence>
        {fullscreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => {
              e.stopPropagation()
              setFullscreen(false)
            }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/95 p-4"
          >
            <button
              type="button"
              onClick={() => setFullscreen(false)}
              className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/70 text-white hover:border-secondary hover:text-secondary"
              aria-label="Cerrar vista ampliada"
            >
              <X className="h-5 w-5" />
            </button>
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative h-[86vh] w-[94vw] max-w-6xl"
            >
              <Image
                src={currentPhoto.src}
                alt={currentPhoto.caption}
                fill
                sizes="95vw"
                className="object-contain"
                priority
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export function PortfolioShowcase() {
  const [activeCategory, setActiveCategory] = useState<"todos" | PortfolioCategoryId>("todos")
  const [activeMunicipality, setActiveMunicipality] = useState<string>("todos")
  const [query, setQuery] = useState("")
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null)

  const categoryCounts = useMemo(() => {
    const map = new Map<string, number>()
    for (const p of portfolioProjects) {
      map.set(p.category, (map.get(p.category) ?? 0) + 1)
    }
    return map
  }, [])

  const municipalityCounts = useMemo(() => {
    const map = new Map<string, number>()
    for (const p of portfolioProjects) {
      map.set(p.municipality, (map.get(p.municipality) ?? 0) + 1)
    }
    return map
  }, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return portfolioProjects.filter((p) => {
      if (activeCategory !== "todos" && p.category !== activeCategory) return false
      if (activeMunicipality !== "todos" && p.municipality !== activeMunicipality) return false
      if (!q) return true
      const haystack = [
        p.title,
        p.client ?? "",
        p.municipality,
        p.department,
        p.period,
        p.summary,
        ...p.disciplines,
        ...p.activities,
      ]
        .join(" ")
        .toLowerCase()
      return haystack.includes(q)
    })
  }, [activeCategory, activeMunicipality, query])

  const featuredProjects = useMemo(
    () => portfolioProjects.filter((p) => p.featured).slice(0, 3),
    [],
  )

  const showSpotlight = activeCategory === "todos" && activeMunicipality === "todos" && !query.trim()

  function handleNavigateProject(delta: number) {
    if (!selectedProject) return
    const list = filtered.length > 0 ? filtered : portfolioProjects
    const currentIndex = list.findIndex((p) => p.slug === selectedProject.slug)
    const nextIndex = (currentIndex + delta + list.length) % list.length
    setSelectedProject(list[nextIndex])
  }

  function selectMunicipalityFromMap(name: string) {
    setActiveMunicipality(name)
    setActiveCategory("todos")
    const el = document.getElementById("proyectos")
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <>
      {/* 01: Featured Editorial Spotlight */}
      {showSpotlight && (
        <section className="container mx-auto px-4 pt-20 lg:px-8 lg:pt-24">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <SectionLabel index="01">Obras destacadas</SectionLabel>
              <SplitHeading className="type-headline mt-4 text-foreground">
                Frentes de obra con respaldo <span className="text-secondary">verificable</span>
              </SplitHeading>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
              Selección de proyectos emblemáticos ejecutados con instrumentación propia y documentados con evidencias
              fotográficas reales de campo.
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-12">
            {featuredProjects.map((project, idx) => {
              const spanClass = idx === 0 ? "lg:col-span-6" : "lg:col-span-3"
              const realCount = project.photos.filter((p) => !p.isIllustrative).length
              return (
                <article
                  key={project.slug}
                  onClick={() => setSelectedProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault()
                      setSelectedProject(project)
                    }
                  }}
                  className={`group frame-ticks relative flex min-h-[340px] cursor-pointer flex-col justify-end overflow-hidden border border-border bg-[var(--ink)] p-6 text-white transition-colors hover:border-secondary ${spanClass}`}
                >
                  <Image
                    src={project.coverImage}
                    alt={project.title}
                    fill
                    sizes={idx === 0 ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 100vw"}
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1520] via-[#0B1520]/60 to-black/15" />

                  <div className="absolute left-5 right-5 top-5 flex items-center justify-between gap-2">
                    <span className="coord-label border border-white/25 bg-black/60 px-2.5 py-1 text-white backdrop-blur-md">
                      {project.id} · DESTACADO
                    </span>
                    <span className="inline-flex items-center gap-1 border border-white/20 bg-black/60 px-2.5 py-1 font-mono text-[11px] text-[#5ED15B] backdrop-blur-md">
                      <Camera className="h-3 w-3" /> {realCount}
                    </span>
                  </div>

                  <div className="relative z-10">
                    <p className="coord-label text-[#5ED15B]">
                      {project.municipality}, {project.department} · {project.period}
                    </p>
                    <h3 className="mt-2 text-xl font-bold leading-snug text-white sm:text-2xl">{project.title}</h3>
                    {project.client ? (
                      <p className="mt-1 text-xs font-medium text-white/80">{project.client}</p>
                    ) : null}
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors group-hover:text-[#5ED15B]">
                      Abrir expediente técnico
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </article>
              )
            })}
          </div>
        </section>
      )}

      {/* 02: Full 25-Project Interactive Catalog */}
      <section id="proyectos" className="container mx-auto px-4 py-20 lg:px-8 lg:py-24">
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <SectionLabel index="02">Experiencia documentada</SectionLabel>
            <SplitHeading className="type-headline mt-4 text-foreground">
              Catálogo completo de <span className="text-secondary">25 proyectos</span>
            </SplitHeading>
          </div>

          {/* Search box */}
          <div className="relative w-full lg:w-96">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar proyecto, cliente, municipio o equipo..."
              aria-label="Buscar proyectos en el portafolio"
              className="w-full rounded-full border border-border bg-card py-3 pl-11 pr-4 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-secondary"
            />
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2 border-b border-border pb-5">
          {[
            { id: "todos" as const, label: `Todos (${portfolioProjects.length})` },
            ...PORTFOLIO_CATEGORIES.map((c) => ({
              id: c.id,
              label: `${c.label} (${categoryCounts.get(c.id) ?? 0})`,
            })),
          ].map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                activeCategory === cat.id ? "text-background" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {activeCategory === cat.id && (
                <motion.span
                  layoutId="activePortfolioCategory"
                  className="absolute inset-0 rounded-full bg-foreground"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10">{cat.label}</span>
            </button>
          ))}
        </div>

        {/* Municipality Filter Bar */}
        <div className="mt-5 mb-10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="coord-label mr-1 text-muted-foreground">Municipio:</span>
            <button
              type="button"
              onClick={() => setActiveMunicipality("todos")}
              className={`rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                activeMunicipality === "todos"
                  ? "border-secondary bg-secondary text-secondary-foreground"
                  : "border-border bg-card text-muted-foreground hover:border-secondary hover:text-foreground"
              }`}
            >
              Todos
            </button>
            {PORTFOLIO_MUNICIPALITIES.map((m) => (
              <button
                key={m.name}
                type="button"
                onClick={() => setActiveMunicipality(m.name)}
                className={`rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                  activeMunicipality === m.name
                    ? "border-secondary bg-secondary text-secondary-foreground"
                    : "border-border bg-card text-muted-foreground hover:border-secondary hover:text-foreground"
                }`}
              >
                {m.name} ({municipalityCounts.get(m.name) ?? 0})
              </button>
            ))}
          </div>

          <p className="coord-label text-muted-foreground">
            Mostrando <span className="font-semibold text-foreground">{filtered.length}</span> de{" "}
            {portfolioProjects.length} proyectos
          </p>
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <motion.div layout className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filtered.map((project, index) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  index={index}
                  onSelect={setSelectedProject}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="frame-ticks border border-border bg-card p-12 text-center">
            <Compass className="mx-auto h-8 w-8 text-secondary" />
            <h3 className="mt-4 text-lg font-semibold text-foreground">No encontramos proyectos con ese filtro</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Pruebe limpiando la búsqueda o seleccionando otra categoría o municipio.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("todos")
                setActiveMunicipality("todos")
                setQuery("")
              }}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-semibold text-background transition-colors hover:bg-secondary"
            >
              Restablecer filtros
            </button>
          </div>
        )}
      </section>

      {/* 03: Regional Footprint & Clients (Dark Cartographic Band) */}
      <section className="section-dark grid-bg relative overflow-hidden border-y border-border py-24 lg:py-28">
        <ContourBackground variant="section" tone="light" />

        <div className="container relative z-10 mx-auto px-4 lg:px-8">
          <div className="grid gap-14 lg:grid-cols-12">
            {/* Municipalities */}
            <div className="lg:col-span-6">
              <SectionLabel index="03">Cobertura territorial</SectionLabel>
              <SplitHeading className="type-headline mt-5">
                Presencia comprobada en <span className="text-secondary">Huila y Tolima</span>
              </SplitHeading>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">
                Seleccione cualquier municipio para filtrar inmediatamente las obras y evidencias ejecutadas en esa
                región.
              </p>

              <div className="mt-8 grid gap-px border border-border bg-border sm:grid-cols-2">
                {PORTFOLIO_MUNICIPALITIES.map((m) => {
                  const count = municipalityCounts.get(m.name) ?? 0
                  const isSelected = activeMunicipality === m.name
                  return (
                    <button
                      key={m.name}
                      type="button"
                      onClick={() => selectMunicipalityFromMap(m.name)}
                      className={`group flex items-center justify-between p-5 text-left transition-colors ${
                        isSelected ? "bg-card" : "bg-[var(--ink)] hover:bg-card"
                      }`}
                    >
                      <div>
                        <span className="coord-label block text-secondary">{m.coords}</span>
                        <span className="mt-1 block text-lg font-semibold text-foreground">{m.name}</span>
                        <span className="text-xs text-muted-foreground">{m.department}</span>
                      </div>
                      <div className="text-right">
                        <span className="block font-mono text-2xl font-semibold text-foreground">{count}</span>
                        <span className="coord-label text-muted-foreground">
                          {count === 1 ? "proyecto" : "proyectos"}
                        </span>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Clients */}
            <div className="lg:col-span-6">
              <SectionLabel index="04">Respaldo empresarial</SectionLabel>
              <SplitHeading className="type-headline mt-5">
                Constructoras y entidades que <span className="text-secondary">confían en PECVA</span>
              </SplitHeading>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">
                Empresas de ingeniería, consorcios inmobiliarios y entidades de servicios públicos que respaldan nuestra
                experiencia técnica documentada.
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {PORTFOLIO_CLIENTS.map((client, i) => (
                  <div
                    key={client}
                    className="flex items-start gap-3 border border-border bg-card/85 p-4 transition-colors hover:border-secondary/60"
                  >
                    <span className="coord-label pt-0.5 text-secondary">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-sm font-medium leading-snug text-foreground">{client}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex items-center gap-3 border border-secondary/40 bg-secondary/10 p-4 text-sm text-foreground">
                <Sparkles className="h-5 w-5 shrink-0 text-secondary" />
                <span>
                  Todos los informes incluyen carteras de campo, planos CAD/PDF certificados y amarre oficial{" "}
                  <strong className="text-secondary">MAGNA-SIRGAS CTM-12</strong>.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dossier Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectDossierModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
            onNavigateProject={handleNavigateProject}
          />
        )}
      </AnimatePresence>
    </>
  )
}
