import type { Metadata } from "next"
import { StructuredData } from "@/components/structured-data"
import { PageHero } from "@/components/page-hero"
import { BlogCatalog } from "@/components/blog-catalog"
import { getAllBlogPosts } from "@/lib/blog"
import { absoluteUrl, siteConfig } from "@/lib/site-config"

export const metadata: Metadata = {
  title: "Blog de topografia y recursos tecnicos",
  description:
    "Articulos sobre georreferenciacion, fotogrametria con drones, gestion predial y mejores practicas para proyectos topograficos.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Blog de topografia | PECVA Topografia",
    description:
      "Recursos y articulos para clientes, interventorias y equipos tecnicos que necesitan tomar mejores decisiones topograficas.",
    url: absoluteUrl("/blog"),
    images: [absoluteUrl(siteConfig.ogImage)],
  },
}

export default function BlogIndexPage() {
  const posts = getAllBlogPosts()

  return (
    <main className="min-h-screen bg-background">
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          name: "Blog PECVA Topografia",
          url: absoluteUrl("/blog"),
          blogPost: posts.map((post) => ({
            "@type": "BlogPosting",
            headline: post.title,
            url: absoluteUrl(`/blog/${post.slug}`),
            datePublished: post.publishedAt,
            image: absoluteUrl(post.image),
          })),
        }}
      />

      <PageHero
        eyebrow="Blog y recursos"
        breadcrumbs={[{ label: "Inicio", href: "/" }, { label: "Blog" }]}
        title={<>Guías para mejores decisiones <span className="text-secondary">topográficas</span></>}
        description={`${posts.length} artículos sobre georreferenciación, fotogrametría, gestión predial y buenas prácticas para proyectos en Colombia.`}
      />

      <section className="container mx-auto px-4 py-16 lg:px-8">
        <BlogCatalog posts={posts} />
      </section>
    </main>
  )
}
