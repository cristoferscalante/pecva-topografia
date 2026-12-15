import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Compass, Shield, Zap, Target } from "lucide-react"
import { StructuredData } from "@/components/structured-data"
import { ContourBackground } from "@/components/contour-background"
import { PageHero } from "@/components/page-hero"
import { SplitHeading } from "@/components/motion/split-heading"
import { SectionLabel } from "@/components/motion/section-label"
import { NosotrosGallery } from "@/components/nosotros-gallery"
import { VideoShowcase } from "@/components/video-showcase"
import { absoluteUrl, siteConfig } from "@/lib/site-config"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Nosotros | AV Topografía",
  description:
    "Conoce a AV Topografía: trayectoria, valores corporativos y equipo de ingeniería de precisión para levantamientos, drones y batimetría en Colombia.",
  alternates: {
    canonical: "/nosotros",
  },
  openGraph: {
    title: "Nosotros | AV Topografía",
    description:
      "Trayectoria, profesionalismo y precisión milimétrica en levantamientos topográficos y catastrales en todo el territorio colombiano.",
    url: absoluteUrl("/nosotros"),
    images: [absoluteUrl(siteConfig.ogImage)],
  },
}

const valueCards = [
  {
    icon: Compass,
    title: "Precisión Absoluta",
    description: "Operamos bajo tolerancias mínimas de error. Empleamos instrumentación calibrada y metodologías rigurosas de control en campo y oficina para garantizar resultados milimétricos en linderos, cotas y ejes.",
  },
  {
    icon: Shield,
    title: "Confianza y Legalidad",
    description: "Cada levantamiento y plano cuenta con el respaldo legal de ingenieros topógrafos matriculados y con tarjeta profesional vigente, alineados a las exigencias catastrales y notariales de Colombia.",
  },
  {
    icon: Zap,
    title: "Agilidad Técnica",
    description: "Entendemos los tiempos críticos de los constructores y diseñadores. Optimizamos nuestros flujos de trabajo en campo y procesamiento de datos para entregar planos y perfiles de manera rápida y puntual.",
  },
  {
    icon: Target,
    title: "Compromiso de Acompañamiento",
    description: "No solo entregamos planos; acompañamos técnicamente a su equipo técnico de diseño, cálculo o legal en cada paso técnico para prevenir reprocesos y sobrecostos.",
  },
]

export default function NosotrosPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-background">
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: "Sobre Nosotros - PECVA Topografia",
          description: "Informacion corporativa, valores, trayectoria y talento humano de PECVA Topografia Profesional en Colombia.",
          url: absoluteUrl("/nosotros"),
          mainEntity: {
            "@type": "LocalBusiness",
            name: siteConfig.legalName,
            description: siteConfig.description,
            telephone: siteConfig.phoneDisplay,
            address: {
              "@type": "PostalAddress",
              addressLocality: siteConfig.address.city,
              addressRegion: siteConfig.address.region,
              addressCountry: siteConfig.address.country,
            },
          },
        }}
      />

      <PageHero
        eyebrow="Nuestra trayectoria"
        breadcrumbs={[{ label: "Inicio", href: "/" }, { label: "Nosotros" }]}
        title={<>Precisión respaldada por <span className="text-secondary">expertos</span></>}
        description="Somos un equipo de profesionales apasionados por la ingeniería topográfica. Servicios integrales en Colombia, con alta precisión y soporte normativo estricto en cada medición."
      />

      {/* Corporate Identity & Story Section */}
      <section className="container mx-auto px-4 py-24 lg:px-8 relative lg:py-32">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="space-y-6">
            <SectionLabel index="01">Quiénes somos</SectionLabel>
            <SplitHeading className="type-headline text-foreground">+15 años liderando la topografía en Colombia</SplitHeading>
            <p className="text-muted-foreground leading-relaxed">
              En <strong>AV Topografía</strong> entendemos que cada plano topográfico es la cimentación de una inversión importante. Ya sea para el trazado de un acueducto, la segregación de un predio o el control volumétrico de una cantera, tratamos cada punto capturado con el máximo rigor técnico.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Equipados con tecnología satelital GNSS RTK de alta gama, estaciones totales láser y drones de fotogrametría aérea, cubrimos la geografía colombiana llevando soluciones confiables a constructoras, consorcios viales, entidades del sector público y propietarios privados.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Button asChild size="lg" className="h-14 rounded-full bg-foreground px-8 text-background hover:bg-secondary">
                <Link href="/#contacto" className="flex items-center gap-2">
                  <span>Solicitar una Cotización</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-14 rounded-full px-8">
                <Link href="/servicios">Ver Servicios Especializados</Link>
              </Button>
            </div>
          </div>

          {/* Stats Highlight Grid */}
          <div className="grid gap-px border border-border bg-border sm:grid-cols-2">
            <div className="bg-card p-8">
              <span className="mb-3 block font-mono text-5xl font-medium tracking-tighter text-foreground">+15</span>
              <h3 className="text-lg font-bold text-foreground mb-1">Años de experiencia</h3>
              <p className="text-sm text-muted-foreground">Trayectoria sólida respaldando frentes de obra civil e infraestructura.</p>
            </div>
            <div className="bg-card p-8">
              <span className="mb-3 block font-mono text-5xl font-medium tracking-tighter text-foreground">100%</span>
              <h3 className="text-lg font-bold text-foreground mb-1">Rigurosidad Catastral</h3>
              <p className="text-sm text-muted-foreground">Planos listos y validados para notarías, curadurías e IGAC.</p>
            </div>
            <div className="bg-card p-8">
              <span className="mb-3 block font-mono text-5xl font-medium tracking-tighter text-foreground">±2mm</span>
              <h3 className="text-lg font-bold text-foreground mb-1">Precisión RTK</h3>
              <p className="text-sm text-muted-foreground">Tolerancias milimétricas en campo utilizando equipos de doble frecuencia.</p>
            </div>
            <div className="bg-card p-8">
              <span className="mb-3 block font-mono text-5xl font-medium tracking-tighter text-foreground">+500</span>
              <h3 className="text-lg font-bold text-foreground mb-1">Mediciones Firmadas</h3>
              <p className="text-sm text-muted-foreground">Clientes respaldados con planos certificados e informes de precisión.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-dark grid-bg relative overflow-hidden py-24 lg:py-32">
        <ContourBackground variant="section" tone="light" />
        <div className="container relative z-10 mx-auto px-4 lg:px-8">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <span className="coord-label text-secondary">02 — Nuestros pilares</span>
            <SplitHeading className="type-headline mt-4">Valores que guían nuestra precisión</SplitHeading>
            <p className="mt-4 text-muted-foreground">
              Nos regimos bajo estrictos estándares éticos y de ingeniería para brindarte la tranquilidad espacial y legal que tu terreno exige.
            </p>
          </div>

          <div className="grid gap-px border border-border bg-border md:grid-cols-2 xl:grid-cols-4">
            {valueCards.map((card, index) => (
              <article
                key={index}
                className="group bg-[var(--ink)] p-8 transition-colors hover:bg-card"
              >
                <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-full border border-border transition-colors group-hover:border-secondary">
                  <card.icon className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{card.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{card.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Video Showcase Section */}
      <section className="container mx-auto border-b border-border px-4 py-24 lg:px-8">
        <VideoShowcase />
      </section>

      {/* Gallery Section */}
      <section className="container mx-auto px-4 py-24 lg:px-8">
        <NosotrosGallery />
      </section>

      <section className="section-dark relative overflow-hidden py-24 lg:py-32">
        <ContourBackground variant="section" tone="light" />
        <div className="container relative z-10 mx-auto max-w-4xl px-4 text-center lg:px-8">
          <span className="coord-label text-secondary">Hablemos</span>
          <SplitHeading className="type-headline mt-6">¿Necesita respaldo técnico profesional?</SplitHeading>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Consúltenos sin costo. Acompañamiento técnico personalizado y cotizaciones ajustadas a su obra civil, predio rural o estudio geodésico.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button asChild size="lg" className="h-14 rounded-full bg-secondary px-8 text-secondary-foreground hover:bg-accent">
              <Link href={siteConfig.whatsappHref} target="_blank" rel="noreferrer">
                Contactar por WhatsApp
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="h-14 rounded-full border-border bg-transparent px-8 text-foreground hover:border-secondary hover:bg-secondary/10 hover:text-secondary">
              <Link href="/#contacto">Ir al formulario</Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  )
}
