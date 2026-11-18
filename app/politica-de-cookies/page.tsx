import { PageHero } from "@/components/page-hero"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Politica de Cookies",
  description: "Informacion general sobre el uso de cookies y herramientas de analitica en el sitio de PECVA Topografia.",
  alternates: {
    canonical: "/politica-de-cookies",
  },
}

export default function CookiesPolicyPage() {
  return (
    <main className="min-h-screen bg-background">
      <PageHero size="md" eyebrow="Legal" breadcrumbs={[{ label: "Inicio", href: "/" }, { label: "Politica de Cookies" }]} title="Politica de Cookies" />
      <div className="container mx-auto max-w-4xl px-4 py-16 lg:px-8">
        
        <div className="space-y-6 text-base leading-8 text-muted-foreground">
          <p>
            Este sitio puede utilizar cookies tecnicas y herramientas de analitica para mejorar
            la experiencia de navegacion y entender que contenidos generan mas interes.
          </p>
          <p>
            La informacion recopilada se usa con fines operativos, estadisticos y de optimizacion del sitio.
          </p>
          <p>
            Si su organizacion exige un tratamiento particular de cookies, puede solicitar mayor
            detalle antes de usar formularios o canales de contacto.
          </p>
        </div>
      </div>
    </main>
  )
}
