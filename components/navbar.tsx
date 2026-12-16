"use client"

import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence, useScroll, useMotionValueEvent, useSpring } from "framer-motion"
import { useLenis } from "lenis/react"
import { ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/lib/site-config"

const navLinks = [
  { section: "inicio", label: "Inicio", isPage: false },
  { section: "nosotros", label: "Nosotros", isPage: true },
  { section: "portafolio", label: "Portafolio", isPage: true },
  { section: "servicios", label: "Servicios", isPage: true },
  { section: "blog", label: "Blog", isPage: true },
  { section: "herramientas", label: "Herramientas", isPage: true },
  { section: "contacto", label: "Contacto", isPage: false },
]

const ease = [0.76, 0, 0.24, 1] as const

export function Navbar() {
  const pathname = usePathname()
  const isHome = pathname === "/"
  const lenis = useLenis()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isHidden, setIsHidden] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState(isHome ? "inicio" : pathname.replace("/", ""))
  const { scrollY, scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 })

  const resolvedLinks = useMemo(
    () =>
      navLinks.map((link) => ({
        ...link,
        href: link.isPage ? `/${link.section}` : isHome ? `#${link.section}` : `/#${link.section}`,
      })),
    [isHome],
  )

  useMotionValueEvent(scrollY, "change", (latest) => {
    const prev = scrollY.getPrevious() ?? 0
    setIsScrolled(latest > 20)
    setIsHidden(latest > prev && latest > 400 && !isMobileMenuOpen)
  })

  // Freeze page scroll while the full-screen menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      lenis?.stop()
      document.documentElement.style.overflow = "hidden"
    } else {
      lenis?.start()
      document.documentElement.style.overflow = ""
    }
    return () => {
      lenis?.start()
      document.documentElement.style.overflow = ""
    }
  }, [isMobileMenuOpen, lenis])

  useEffect(() => setIsMobileMenuOpen(false), [pathname])

  useEffect(() => {
    if (!isHome) {
      if (pathname.startsWith("/servicios")) setActiveSection("servicios")
      else if (pathname.startsWith("/blog")) setActiveSection("blog")
      else if (pathname.startsWith("/portafolio")) setActiveSection("portafolio")
      else if (pathname.startsWith("/nosotros")) setActiveSection("nosotros")
      else if (pathname.startsWith("/herramientas")) setActiveSection("herramientas")
      else if (pathname.includes("politica") || pathname.includes("terminos")) setActiveSection("")
      else setActiveSection("inicio")
      return
    }

    const handleScroll = () => {
      const sections = navLinks.filter((link) => !link.isPage).map((link) => link.section)
      for (const section of sections.reverse()) {
        const element = document.getElementById(section)
        if (element && element.getBoundingClientRect().top <= 120) {
          setActiveSection(section)
          break
        }
      }
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [isHome, pathname])

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: isHidden ? -110 : 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 top-0 z-50 px-3 pt-3"
      >
        <div
          className={`container mx-auto rounded-full border px-3 transition-[background-color,border-color,box-shadow] duration-500 lg:px-4 ${
            isScrolled || isMobileMenuOpen
              ? "border-border/70 bg-background/80 shadow-[0_8px_30px_-12px_rgba(15,29,43,0.25)] backdrop-blur-xl"
              : "border-transparent bg-transparent"
          }`}
        >
          <nav className="flex h-16 items-center justify-between">
            <Link href="/" className="flex items-center gap-3" aria-label={`${siteConfig.name} — inicio`}>
              <motion.div className="relative h-11 w-11" whileHover={{ rotate: -8 }} transition={{ type: "spring", stiffness: 300, damping: 15 }}>
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1-Byc7z2G5QOHsXI7QXXZMouj9f1HqDM.png"
                  alt="PECVA Topografia Logo"
                  fill
                  sizes="44px"
                  className="object-contain"
                  priority
                />
              </motion.div>
              <span className="coord-label hidden text-foreground xl:inline">PECVA · Topografía</span>
            </Link>

            <div className="hidden items-center md:flex">
              {resolvedLinks.map((link) => {
                const isActive = activeSection === link.section
                return (
                  <Link key={link.section} href={link.href} className="group relative px-3.5 py-2 text-sm font-medium lg:px-4">
                    <span className={`relative z-10 transition-colors ${isActive ? "text-foreground" : "text-muted-foreground group-hover:text-foreground"}`}>
                      {link.label}
                    </span>
                    {isActive ? (
                      <motion.span
                        layoutId="activeSection"
                        className="absolute inset-0 rounded-full bg-foreground/[0.06]"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    ) : null}
                  </Link>
                )
              })}
            </div>

            <div className="hidden md:block">
              <Button asChild className="group rounded-full bg-foreground px-5 text-background hover:bg-secondary">
                <Link href={isHome ? "#contacto" : "/#contacto"} className="flex items-center gap-1.5">
                  Cotizar
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </Button>
            </div>

            <button
              className="relative flex h-11 w-11 flex-col items-center justify-center gap-1.5 md:hidden"
              onClick={() => setIsMobileMenuOpen((v) => !v)}
              aria-label={isMobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={isMobileMenuOpen}
            >
              <motion.span
                className="block h-[1.5px] w-6 bg-foreground"
                animate={isMobileMenuOpen ? { rotate: 45, y: 3.75 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.4, ease }}
              />
              <motion.span
                className="block h-[1.5px] w-6 bg-foreground"
                animate={isMobileMenuOpen ? { rotate: -45, y: -3.75 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.4, ease }}
              />
            </button>
          </nav>
        </div>
      </motion.header>

      {/* Scroll progress (survey line) */}
      <motion.div className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-secondary" style={{ scaleX: progress }} aria-hidden="true" />

      <AnimatePresence>
        {isMobileMenuOpen ? (
          <motion.div
            key="mobile-menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease }}
            className="section-dark grid-bg fixed inset-0 z-40 flex flex-col px-6 pb-10 pt-28 md:hidden"
          >
            <nav className="flex flex-1 flex-col justify-center">
              {resolvedLinks.map((link, index) => (
                <div key={link.section} className="overflow-hidden border-b border-border">
                  <motion.div
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "100%" }}
                    transition={{ duration: 0.7, delay: 0.15 + index * 0.05, ease }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-baseline gap-4 py-4 text-4xl font-semibold tracking-tight"
                    >
                      <span className="coord-label text-secondary">{String(index + 1).padStart(2, "0")}</span>
                      {link.label}
                    </Link>
                  </motion.div>
                </div>
              ))}
            </nav>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ delay: 0.5 }} className="space-y-4">
              <Button asChild size="lg" className="h-14 w-full rounded-full bg-secondary text-base text-secondary-foreground">
                <Link href={isHome ? "#contacto" : "/#contacto"} onClick={() => setIsMobileMenuOpen(false)}>
                  Solicitar cotización
                </Link>
              </Button>
              <p className="coord-label text-center text-muted-foreground">
                {siteConfig.phoneDisplay} · {siteConfig.address.city}, {siteConfig.address.region}
              </p>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  )
}
