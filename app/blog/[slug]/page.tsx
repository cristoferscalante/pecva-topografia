import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight, Calendar, ChevronRight, Clock3, MessageCircle, User } from "lucide-react"
import { MarkdownRenderer } from "@/components/markdown-renderer"
import { StructuredData } from "@/components/structured-data"
import { ContourBackground } from "@/components/contour-background"
import { SplitHeading } from "@/components/motion/split-heading"
import { RevealImage } from "@/components/motion/reveal-image"
import { getAllBlogPosts, getBlogPostBySlug } from "@/lib/blog"
import { formatBlogDate, normalizeBlogCategory } from "@/lib/blog-shared"
import { absoluteUrl, buildWhatsAppUrl, siteConfig } from "@/lib/site-config"
import { servicesData } from "@/lib/services-data"

type Props = {
  params: Promise<{ slug: string }>
}

function extractFaqs(content: string): { question: string; answer: string }[] {
  const faqMatch = content.match(/##\s*(?:Preguntas\s+[Ff]recuentes|FAQs?)\s*([\s\S]*)$/i)
  if (!faqMatch) return []

  const block = faqMatch[1]
  const items: { question: string; answer: string }[] = []
  const rawSections = block.split(/(?=###\s+)/)

  for (const sec of rawSections) {
    const trimmed = sec.trim()
    if (!trimmed.startsWith("###")) continue

    const lines = trimmed.split("\n")
    const question = lines[0].replace(/^###\s+/, "").trim()
    const answer = lines.slice(1).join(" ").trim().replace(/\s+/g, " ")

    if (question && answer) {
      items.push({ question, answer })
    }
  }

  return items
}

export async function generateStaticParams() {
  return getAllBlogPosts().map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = getBlogPostBySlug(slug)

  if (!post) {
    return {}
  }

  const imageUrl = absoluteUrl(post.image)
  const canonicalUrl = `/blog/${post.slug}`

  return {
    title: post.title,
    description: post.seoDescription,
    keywords: post.keywords,
    robots: {
      index: true,
      follow: true,
      googlebot: { index: true, follow: true },
    },
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: post.title,
      description: post.seoDescription,
      url: absoluteUrl(canonicalUrl),
      type: "article",
      publishedTime: post.publishedAt,
      authors: [post.author],
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 675,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.seoDescription,
      images: [imageUrl],
    },
  }
}

export default async function BlogArticlePage({ params }: Props) {
  const { slug } = await params
  const post = getBlogPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const faqs = extractFaqs(post.content)
  const relatedServices = servicesData.filter((service) =>
    post.relatedServiceSlugs.includes(service.slug)
  )
  const category = normalizeBlogCategory(post.category)
  const contactUrl = buildWhatsAppUrl(`Hola PECVA, leí el artículo "${post.title}" y quisiera asesoría profesional.`)

  return (
    <main className="min-h-screen bg-background">
      {/* Schema.org BlogPosting */}
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.seoDescription,
          image: absoluteUrl(post.image),
          datePublished: post.publishedAt,
          author: {
            "@type": "Organization",
            name: post.author,
          },
          publisher: {
            "@type": "Organization",
            name: siteConfig.legalName,
          },
          mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
        }}
      />

      {/* Schema.org FAQPage for Google Rich Snippets */}
      {faqs.length > 0 && (
        <StructuredData
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer,
              },
            })),
          }}
        />
      )}

      <article className="pb-20">
        <section className="grid-bg relative overflow-hidden border-b border-border">
          <ContourBackground variant="subtle" />
          <div className="container relative z-10 mx-auto px-4 pb-14 pt-32 lg:px-8 lg:pb-20 lg:pt-40">
            <nav aria-label="Breadcrumb" className="coord-label mb-10 flex flex-wrap items-center gap-1.5 text-muted-foreground">
              <Link href="/" className="transition-colors hover:text-foreground">Inicio</Link>
              <ChevronRight className="h-3.5 w-3.5" />
              <Link href="/blog" className="transition-colors hover:text-foreground">Blog</Link>
              <ChevronRight className="h-3.5 w-3.5" />
              <span className="font-medium text-foreground">{post.title}</span>
            </nav>

            <span className="coord-label inline-flex items-center gap-3 text-secondary">
              <span className="h-px w-8 bg-current" />
              {category.label}
            </span>
            <SplitHeading as="h1" immediate className="type-headline mt-6 max-w-5xl text-foreground">
              {post.title}
            </SplitHeading>
            <div className="coord-label mt-8 flex flex-wrap items-center gap-5 text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <User className="h-3.5 w-3.5" />
                {post.author}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" />
                {formatBlogDate(post.publishedAt)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock3 className="h-3.5 w-3.5" />
                {post.readTime}
              </span>
            </div>
          </div>
        </section>

        <section className="container mx-auto grid gap-12 px-4 pt-12 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-16 lg:px-8">
          <div>
            <div className="frame-ticks mb-12 border border-border p-2">
              <RevealImage src={post.image} alt={post.title} priority className="aspect-[16/9]" sizes="(max-width: 1024px) 100vw, 800px" />
            </div>
            <MarkdownRenderer content={post.content} />
          </div>

          <aside className="space-y-6 lg:sticky lg:top-28 lg:h-fit">
            <div className="border border-border bg-card p-6">
              <p className="coord-label text-secondary">
                Servicios relacionados
              </p>
              <div className="mt-5 space-y-4">
                {relatedServices.length === 0 && (
                  <p className="text-sm text-muted-foreground">
                    Explore nuestro{" "}
                    <Link href="/servicios" className="font-semibold text-primary hover:text-secondary">
                      catálogo completo de servicios
                    </Link>
                    .
                  </p>
                )}
                {relatedServices.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/servicios/${service.slug}`}
                    className="group block border-t border-border pt-4 first:border-t-0 first:pt-0"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        sizes="300px"
                      />
                    </div>
                    <h3 className="mt-4 font-semibold text-foreground">{service.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {service.shortDescription}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                      Ver servicio
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="section-dark frame-ticks p-6">
              <p className="text-sm font-semibold text-foreground">¿Necesita asesoría profesional?</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Nuestro equipo de ingenieros y topógrafos matriculados ante el CPNT responde
                cotizaciones formales en menos de 24 horas.
              </p>
              <a
                href={contactUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2.5 text-sm font-semibold text-secondary-foreground transition-colors hover:bg-accent"
              >
                <MessageCircle className="h-4 w-4" />
                Hablar con un especialista
              </a>
            </div>
          </aside>
        </section>

        <section className="container mx-auto mt-16 px-4 lg:px-8">
          <div className="grid-bg border border-border p-10 text-center sm:p-16">
            <p className="coord-label text-secondary">Siga explorando</p>
            <h2 className="type-headline mx-auto mt-4 max-w-3xl text-foreground">Más artículos sobre {category.label.toLowerCase()}</h2>
            <p className="mx-auto mt-2 max-w-xl text-muted-foreground">
              Revise el resto de nuestras guías técnicas o vuelva al listado completo del blog.
            </p>
            <Link
              href="/blog"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-secondary"
            >
              Ver todos los artículos
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </article>
    </main>
  )
}
