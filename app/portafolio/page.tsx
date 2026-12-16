import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Building2, MessageCircle, ShieldCheck, Users } from "lucide-react"
import { PageHero } from "@/components/page-hero"
import { StructuredData } from "@/components/structured-data"
import { ContourBackground } from "@/components/contour-background"
import { SplitHeading } from "@/components/motion/split-heading"
import { Counter } from "@/components/motion/counter"
import { PortfolioShowcase } from "@/components/portfolio-showcase"
import { Button } from "@/components/ui/button"
import {
  PORTFOLIO_CLIENTS,
  PORTFOLIO_COMPANY,
  PORTFOLIO_MUNICIPALITIES,
  TOTAL_REAL_FIELD_PHOTOS,
  portfolioProjects,
} from "@/lib/portfolio-data"
import { absoluteUrl, siteConfig } from "@/lib/site-config"

export const metadata: Metadata = {
  title: "Portafolio Virtual de Proyectos | PECVA Topografía",
  description:
    "Explora el portafolio empresarial de Estudios Topográficos PECVA S.A.S. (NIT 901.867.101-5): 25 proyectos documentados con evidencias fotográficas reales en Huila y Tolima.",
  alternates: {
    canonical: "/portafolio",
  },
  openGraph: {
    title: "Portafolio Virtual | Estudios Topográficos PECVA S.A.S.",
    description:
      "25 proyectos y frentes de obra documentados con más de 115 evidencias reales de campo en topografía, drones, vías, urbanismo y georreferenciación MAGNA-SIRGAS.",
    url: absoluteUrl("/portafolio"),
    images: [absoluteUrl("/images/portafolio/proyecto-nissan-terrazas/01.webp")],
  },
}

const kpis = [
  { value: portfolioProjects.length, prefix: "", suffix: "", label: "Proyectos documentados" },
  { value: TOTAL_REAL_FIELD_PHOTOS, prefix: "+", suffix: "", label: "Evidencias reales de campo" },
  { value: PORTFOLIO_MUNICIPALITIES.length, prefix: "", suffix: "", label: "Municipios en Huila y Tolima" },
  { value: PORTFOLIO_CLIENTS.length, prefix: "+", suffix: "", label: "Constructoras y entidades" },
]

export default function PortafolioPage() {
  return (
    <main className="min-h-screen overflow-x-clip bg-background">
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: `Portafolio Empresarial — ${PORTFOLIO_COMPANY.legalName}`,
          description:
            "Portafolio virtual interactivo con 25 proyectos topográficos documentados y evidencias fotográficas de campo en Huila y Tolima.",
          url: absoluteUrl("/portafolio"),
          publisher: {
            "@type": "Organization",
            name: PORTFOLIO_COMPANY.legalName,
            taxID: PORTFOLIO_COMPANY.nit,
            url: absoluteUrl("/"),
            address: {
              "@type": "PostalAddress",
              addressLocality: "Pitalito",
              addressRegion: "Huila",
              addressCountry: "CO",
            },
          },
          mainEntity: {
            "@type": "ItemList",
            numberOfItems: portfolioProjects.length,
            itemListElement: portfolioProjects.map((project) => ({
              "@type": "ListItem",
              position: project.number,
              name: project.title,
              description: project.summary,
              image: absoluteUrl(project.coverImage),
            })),
          },
        }}
      />

      <PageHero
        eyebrow={`Portafolio empresarial · NIT ${PORTFOLIO_COMPANY.nit}`}
        breadcrumbs={[
          { label: "Inicio", href: "/" },
          { label: "Nosotros", href: "/nosotros" },
          { label: "Portafolio" },
        ]}
        title={
          <>
            Precisión técnica para <span className="text-secondary">construir con confianza</span>
          </>
        }
        description={
          <>
            Experiencia comprobada de <strong>{PORTFOLIO_COMPANY.legalName}</strong> ({PORTFOLIO_COMPANY.headquarters}):{" "}
            {portfolioProjects.length} proyectos y frentes de obra documentados con informes técnicos, planos
            georreferenciados y evidencias fotográficas reales de campo.
          </>
        }
      >
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button
            asChild
            size="lg"
            className="h-13 rounded-full bg-foreground px-7 text-sm font-semibold text-background hover:bg-secondary"
          >
            <a href="#proyectos">
              Explorar los 25 proyectos
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="h-13 rounded-full border-border bg-card/80 px-7 text-sm font-semibold text-foreground hover:border-secondary hover:bg-secondary/10 hover:text-secondary"
          >
            <Link href="/nosotros">
              <Users className="mr-2 h-4 w-4" />
              Sobre Nosotros y Equipo
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            className="h-13 rounded-full bg-[#15803D] px-7 text-sm font-semibold text-white hover:bg-[#166534]"
          >
            <a href={siteConfig.whatsappHref} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="mr-2 h-4 w-4" />
              Solicitar cotización
            </a>
          </Button>
        </div>

        {/* Corporate KPI Strip */}
        <div className="mt-12 grid grid-cols-2 border-t border-border/80 pt-8 md:grid-cols-4">
          {kpis.map((item, idx) => (
            <div
              key={item.label}
              className={`py-2 pr-4 ${idx % 2 === 1 ? "border-l border-border/80 pl-5" : ""} ${idx > 0 ? "md:border-l md:border-border/80 md:pl-6" : ""}`}
            >
              <Counter
                value={item.value}
                prefix={item.prefix}
                suffix={item.suffix}
                className="block font-mono text-3xl font-semibold tracking-tight text-foreground md:text-4xl"
              />
              <span className="coord-label mt-1.5 block text-muted-foreground">{item.label}</span>
            </div>
          ))}
        </div>
      </PageHero>

      {/* Main Interactive Virtual Portfolio */}
      <PortfolioShowcase />

      {/* Corporate Identity Bridge back to Nosotros & Contact */}
      <section className="relative overflow-hidden bg-background py-24 lg:py-28">
        <ContourBackground variant="subtle" />
        <div className="container relative z-10 mx-auto max-w-5xl px-4 lg:px-8">
          <div className="frame-ticks border border-border bg-card p-8 sm:p-12">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <span className="coord-label inline-flex items-center gap-2 text-secondary">
                  <ShieldCheck className="h-4 w-4" />
                  Respaldo institucional · NIT {PORTFOLIO_COMPANY.nit}
                </span>
                <SplitHeading className="type-headline mt-4 text-foreground">
                  ¿Quiere su próximo proyecto con este nivel de control?
                </SplitHeading>
                <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                  Conozca nuestra historia, valores corporativos e instrumentación propia en la sección{" "}
                  <Link href="/nosotros" className="font-semibold text-secondary underline-offset-4 hover:underline">
                    Nosotros
                  </Link>{" "}
                  o cotice directamente con nuestro equipo de ingenieros topógrafos.
                </p>
              </div>

              <div className="flex flex-col gap-3 lg:col-span-5">
                <a
                  href={siteConfig.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-[#15803D] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#166534]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Hablar con un ingeniero por WhatsApp
                </a>
                <Link
                  href="/nosotros"
                  className="inline-flex h-13 items-center justify-center gap-2 rounded-full border border-border bg-background px-7 text-sm font-semibold text-foreground transition-colors hover:border-secondary hover:text-secondary"
                >
                  <Building2 className="h-4 w-4" />
                  Conocer más sobre PECVA
                </Link>
                <Link
                  href="/#contacto"
                  className="inline-flex h-13 items-center justify-center gap-2 rounded-full border border-border bg-transparent px-7 text-sm font-semibold text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
                >
                  Ir al formulario de cotización
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
