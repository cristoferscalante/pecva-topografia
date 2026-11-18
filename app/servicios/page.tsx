import type { Metadata } from "next"
import { StructuredData } from "@/components/structured-data"
import { PageHero } from "@/components/page-hero"
import { ServiceCatalog } from "@/components/service-catalog"
import { absoluteUrl, siteConfig } from "@/lib/site-config"
import { servicesData } from "@/lib/services-data"

export const metadata: Metadata = {
  title: "Servicios de topografia",
  description:
    "Conoce los servicios de topografia de PECVA Topografia: levantamientos, georreferenciacion, fotogrametria con drones, batimetria y apoyo para proyectos de ingenieria.",
  alternates: {
    canonical: "/servicios",
  },
  openGraph: {
    title: "Servicios de topografia | PECVA Topografia",
    description:
      "Servicios tecnicos para ingenieria, urbanismo, predios, vias, acueductos y levantamientos con precision profesional.",
    url: absoluteUrl("/servicios"),
    images: [absoluteUrl(siteConfig.ogImage)],
  },
}

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-background">
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Servicios de topografia",
          url: absoluteUrl("/servicios"),
          hasPart: servicesData.map((service) => ({
            "@type": "Service",
            name: service.title,
            description: service.seoDescription,
            url: absoluteUrl(`/servicios/${service.slug}`),
          })),
        }}
      />

      <PageHero
        eyebrow="Servicios especializados"
        breadcrumbs={[{ label: "Inicio", href: "/" }, { label: "Servicios" }]}
        title={<>Topografía aplicada a decisiones <span className="text-secondary">técnicas</span></>}
        description="Levantamientos, urbanismo, corredores, redes y proyectos que necesitan precisión y trazabilidad. Filtre por frente de trabajo y cotice directo por WhatsApp."
      />

      <section className="container mx-auto px-4 py-16 lg:px-8">
        <ServiceCatalog />
      </section>
    </main>
  )
}
