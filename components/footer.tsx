"use client"

import Link from "next/link"
import { FormEvent, useState } from "react"
import { ContourBackground } from "@/components/contour-background"
import { SplitHeading } from "@/components/motion/split-heading"
import { CoordTicker } from "@/components/motion/coord-ticker"
import { ArrowUpRight, Facebook, Instagram, Loader2, Mail } from "lucide-react"
import { buildMailtoUrl, siteConfig } from "@/lib/site-config"
import { toast } from "sonner"

const footerLinks = {
  servicios: [
    { label: "Levantamientos topograficos", href: "/servicios/levantamiento-planimetrico-altimetrico" },
    { label: "Desenglobes y englobes", href: "/servicios/desenglobes-y-englobes" },
    { label: "Fotogrametria con drones", href: "/servicios/fotogrametria-con-drones" },
    { label: "Batimetria", href: "/servicios/batimetria" },
    { label: "Georreferenciacion", href: "/servicios/georreferenciacion-magna-sirgas" },
  ],
  empresa: [
    { label: "Nosotros", href: "/nosotros" },
    { label: "Portafolio", href: "/portafolio" },
    { label: "Servicios", href: "/servicios" },
    { label: "Blog", href: "/blog" },
    { label: "Herramientas", href: "/herramientas" },
    { label: "Contacto", href: "/#contacto" },
  ],
  legal: [
    { label: "Terminos y Condiciones", href: "/terminos-y-condiciones" },
    { label: "Politica de Privacidad", href: "/politica-de-privacidad" },
    { label: "Politica de Cookies", href: "/politica-de-cookies" },
  ],
} as const

const socialLinks = [
  { icon: Facebook, href: siteConfig.social.facebook, label: "Facebook" },
  { icon: Instagram, href: siteConfig.social.instagram, label: "Instagram" },
] as const

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="group inline-flex items-center gap-1 text-sm transition-colors hover:text-secondary">
        <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">
          {children}
        </span>
        <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
      </Link>
    </li>
  )
}

export function Footer() {
  const [footerEmail, setFooterEmail] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleFooterSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!footerEmail || typeof window === "undefined" || isSubmitting) {
      return
    }

    setIsSubmitting(true)
    const toastId = toast.loading("Suscribiéndose al boletín...")

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: "Suscriptor del Boletín",
          email: footerEmail,
          phone: "No proporcionado",
          service: "boletin",
          message: "Solicitud de suscripción al boletín de noticias y novedades desde el pie de página de la web.",
        }),
      })

      if (response.ok) {
        toast.success("¡Suscripción enviada con éxito! Revisa tu correo.", {
          id: toastId,
        })
        setFooterEmail("")
      } else {
        throw new Error("SMTP newsletter subscription failed")
      }
    } catch (error) {
      console.error("Error al suscribirse:", error)
      toast.error("Hubo un problema al procesar tu suscripción. Intenta de nuevo.", {
        id: toastId,
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <footer className="section-dark relative overflow-hidden border-t border-border">
      <ContourBackground variant="section" tone="light" />

      <div className="container relative z-10 mx-auto px-4 lg:px-8">
        {/* Big CTA */}
        <div className="border-b border-border py-20 lg:py-28">
          <span className="coord-label text-secondary">¿Tiene un proyecto en mente?</span>
          <Link href="/#contacto" className="group mt-6 flex items-end justify-between gap-6">
            <SplitHeading as="p" className="type-display max-w-5xl transition-colors duration-500 group-hover:text-secondary">
              Midamos su terreno.
            </SplitHeading>
            <span className="mb-3 hidden h-20 w-20 shrink-0 items-center justify-center rounded-full border border-border transition-all duration-500 group-hover:rotate-45 group-hover:border-secondary group-hover:bg-secondary group-hover:text-secondary-foreground md:flex lg:h-28 lg:w-28">
              <ArrowUpRight className="h-8 w-8" />
            </span>
          </Link>
        </div>

        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" className="group flex flex-col">
              <span className="text-lg font-semibold tracking-tight transition-colors group-hover:text-secondary">PECVA Topografía</span>
              <span className="coord-label mt-1 text-muted-foreground">Topografía profesional</span>
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Servicios técnicos de topografía para proyectos de ingeniería, predios, urbanismo y obra civil en Colombia.
            </p>
            <div className="mt-6 flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border transition-colors hover:border-secondary hover:bg-secondary hover:text-secondary-foreground"
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {(
            [
              ["Servicios", footerLinks.servicios],
              ["Empresa", footerLinks.empresa],
            ] as const
          ).map(([title, links]) => (
            <div key={title} className="lg:col-span-2">
              <h4 className="coord-label mb-6 text-muted-foreground">{title}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <FooterLink key={link.href} href={link.href}>
                    {link.label}
                  </FooterLink>
                ))}
              </ul>
            </div>
          ))}

          <div className="lg:col-span-4">
            <h4 className="coord-label mb-6 text-muted-foreground">Boletín</h4>
            <p className="mb-4 text-sm text-muted-foreground">Reciba los artículos técnicos del blog en su correo.</p>
            <form onSubmit={handleFooterSubmit} className="flex items-center gap-2 border-b border-border pb-2 focus-within:border-secondary">
              <input
                type="email"
                placeholder="tu@email.com"
                aria-label="Correo electrónico"
                value={footerEmail}
                onChange={(event) => setFooterEmail(event.target.value)}
                required
                disabled={isSubmitting}
                className="flex-1 bg-transparent py-2 text-base placeholder:text-muted-foreground/60 focus:outline-none disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={isSubmitting}
                aria-label="Suscribirse"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-secondary-foreground transition-transform hover:scale-105 disabled:opacity-50"
              >
                {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Mail className="h-4 w-4" />}
              </button>
            </form>

            <h4 className="coord-label mb-4 mt-10 text-muted-foreground">Legal</h4>
            <ul className="space-y-2">
              {footerLinks.legal.map((link) => (
                <FooterLink key={link.href} href={link.href}>
                  {link.label}
                </FooterLink>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-border py-6 md:flex-row">
          <p className="coord-label text-muted-foreground">© {new Date().getFullYear()} PECVA Topografía</p>
          <CoordTicker className="hidden lg:flex" />
          <p className="coord-label text-muted-foreground">
            Diseño y desarrollo{" "}
            <a href="https://v1tr0.com/" target="_blank" rel="noopener noreferrer" className="text-secondary hover:underline">
              V1TR0
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
