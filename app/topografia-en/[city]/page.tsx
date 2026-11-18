import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight, CheckCircle2, MessageCircle, Award, Compass, HeartHandshake } from "lucide-react"
import { StructuredData } from "@/components/structured-data"
import { ContourBackground } from "@/components/contour-background"
import { PageHero } from "@/components/page-hero"
import { SplitHeading } from "@/components/motion/split-heading"
import { servicesData } from "@/lib/services-data"
import { citiesData, citiesDataBySlug } from "@/lib/cities-data"
import { absoluteUrl, siteConfig } from "@/lib/site-config"
import { Button } from "@/components/ui/button"

type Props = {
  params: Promise<{ city: string }>
}

export async function generateStaticParams() {
  return citiesData.map((city) => ({ city: city.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city } = await params
  const cityData = citiesDataBySlug.get(city)

  if (!cityData) {
    return {}
  }

  const title = `Topografía en ${cityData.name} | PECVA Topografía`
  const description = `${cityData.description} Equipamiento de precisión y profesionales certificados para sus levantamientos y loteamientos.`

  return {
    title,
    description,
    keywords: cityData.keywords,
    robots: {
      index: true,
      follow: true,
      googlebot: { index: true, follow: true },
    },
    alternates: {
      canonical: `/topografia-en/${cityData.slug}`,
    },
    openGraph: {
      title,
      description,
      url: absoluteUrl(`/topografia-en/${cityData.slug}`),
      images: [absoluteUrl(siteConfig.ogImage)],
    },
  }
}

export default async function CitySEOPage({ params }: Props) {
  const { city } = await params
  const cityData = citiesDataBySlug.get(city)

  if (!cityData) {
    notFound()
  }

  const isEpicenter = cityData.slug === "pitalito"
  const whatsAppUrl = `https://wa.me/573226219982?text=Hola,%20me%20interesa%20recibir%20informacion%20sobre%20sus%20servicios%20de%20topografia%20en%20${encodeURIComponent(cityData.name)}`

  return (
    <main className="min-h-screen overflow-hidden bg-background">
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: `${siteConfig.legalName} - Topografía en ${cityData.name}`,
          description: cityData.description,
          url: absoluteUrl(`/topografia-en/${cityData.slug}`),
          telephone: siteConfig.phoneDisplay,
          address: {
            "@type": "PostalAddress",
            addressLocality: cityData.name,
            addressRegion: cityData.region,
            addressCountry: "Colombia",
          },
          areaServed: [cityData.name, "Colombia"],
        }}
      />

      <PageHero
        eyebrow={`Servicios en ${cityData.name}, ${cityData.region}`}
        breadcrumbs={[{ label: "Inicio", href: "/" }, { label: "Cobertura" }, { label: cityData.name }]}
        title={<>Precisión topográfica en <span className="text-secondary">{cityData.name}</span></>}
        description={`${cityData.intro} Brindamos soporte de alta precisión con total movilidad operativa en ${cityData.name} y municipios aledaños.`}
      >
        {!isEpicenter && (
          <div className="frame-ticks mt-8 flex max-w-2xl items-start gap-3 border border-border bg-card/70 p-5 backdrop-blur-sm">
            <Award className="mt-0.5 h-5 w-5 flex-none text-secondary" />
            <p className="text-sm leading-relaxed text-muted-foreground">
              <strong className="text-foreground">Epicentro técnico</strong>: nuestro centro de operaciones está en <strong className="text-foreground">Pitalito, Huila</strong>, con plena movilidad y equipos de doble frecuencia para respaldar sus obras en {cityData.name} y {cityData.region}.
            </p>
          </div>
        )}
        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href={whatsAppUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-14 items-center gap-2 rounded-full bg-foreground px-8 text-sm font-semibold text-background transition-colors hover:bg-secondary"
          >
            <MessageCircle className="h-4 w-4" />
            Cotizar en {cityData.name}
          </a>
          <Link
            href="/#contacto"
            className="inline-flex h-14 items-center gap-2 rounded-full border border-border bg-background/60 px-8 text-sm font-semibold text-foreground backdrop-blur transition-colors hover:border-secondary hover:text-secondary"
          >
            Ir al formulario
          </Link>
        </div>
      </PageHero>

      {/* Services Showcase for City */}
      <section className="container mx-auto px-4 py-24 lg:px-8 lg:py-32">
        <div className="mb-16 max-w-3xl">
          <span className="coord-label text-secondary">01 — Nuestra cobertura</span>
          <SplitHeading className="type-headline mt-4 text-foreground">Soluciones de ingeniería en {cityData.name}</SplitHeading>
          <p className="mt-4 text-muted-foreground">
            Ofrecemos un portafolio completo con especificaciones técnicas rigurosas y equipos calibrados.
          </p>
        </div>

        <div className="grid gap-x-8 gap-y-14 md:grid-cols-2 xl:grid-cols-3">
          {servicesData.map((service) => (
            <article
              key={service.slug}
              className="group flex flex-col"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image src={service.image} alt={service.title} fill sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-[1.2s] group-hover:scale-105" />
              </div>
              <div className="pt-5">
                <h3 className="text-xl font-semibold tracking-tight text-foreground line-clamp-1">{service.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground line-clamp-2">{service.shortDescription}</p>
                <ul className="mt-5 space-y-3">
                  {service.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-foreground">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none text-secondary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 pt-5 border-t border-border flex items-center justify-between">
                  <Link
                    href={`/servicios/${service.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-secondary"
                  >
                    Ver especificaciones
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <span className="coord-label text-secondary">Disponible</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Corporate Values */}
      <section className="section-dark grid-bg relative overflow-hidden py-24 lg:py-32">
        <ContourBackground variant="section" tone="light" />
        <div className="container relative z-10 mx-auto px-4 lg:px-8 max-w-5xl">
          <div className="mx-auto mb-16 text-center max-w-3xl">
            <span className="coord-label text-secondary">02 — Nuestros pilares</span>
            <SplitHeading className="type-headline mt-4">Rigor técnico y valores de precisión</SplitHeading>
            <p className="mt-4 text-muted-foreground">
              Aseguramos la fiabilidad geométrica y el respaldo normativo que sus mediciones en {cityData.name} exigen.
            </p>
          </div>

          <div className="grid gap-px border border-border bg-border sm:grid-cols-3">
            <div className="bg-[var(--ink)] p-8 text-center">
              <div className="w-12 h-12 mb-5 rounded-2xl bg-secondary/10 flex items-center justify-center mx-auto">
                <Compass className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">Precisión Absoluta</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">Instrumentación calibrada de alta gama y tolerancias milimétricas en campo.</p>
            </div>
            <div className="bg-[var(--ink)] p-8 text-center">
              <div className="w-12 h-12 mb-5 rounded-2xl bg-secondary/10 flex items-center justify-center mx-auto">
                <Award className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">Respaldo Legal</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">Profesionales matriculados con firmas certificadas aptas para trámites catastrales e IGAC.</p>
            </div>
            <div className="bg-[var(--ink)] p-8 text-center">
              <div className="w-12 h-12 mb-5 rounded-2xl bg-secondary/10 flex items-center justify-center mx-auto">
                <HeartHandshake className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">Acompañamiento</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">Soporte directo a sus diseñadores viales, civiles, notarías y curadurías.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-t border-border bg-muted/40 py-24 lg:py-32">
        <ContourBackground variant="subtle" />
        <div className="container relative z-10 mx-auto max-w-4xl px-4 text-center lg:px-8">
          <span className="coord-label text-secondary">Hablemos</span>
          <SplitHeading className="type-headline mt-6 text-foreground">¿Tiene requerimientos en {cityData.name}?</SplitHeading>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Consúltenos sin costo. Soporte técnico personalizado y presupuestos ajustados a la faja vial, predio rural o levantamiento geodésico que necesite en {cityData.name}.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-14 items-center gap-2 rounded-full bg-secondary px-8 text-sm font-semibold text-secondary-foreground transition-colors hover:bg-accent"
            >
              <MessageCircle className="h-4 w-4" />
              Hablar con un ingeniero
            </a>
            <Link
              href="/#contacto"
              className="inline-flex h-14 items-center gap-2 rounded-full border border-border px-8 text-sm font-semibold text-foreground transition-colors hover:border-secondary hover:text-secondary"
            >
              Enviar correo electrónico
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
