"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { useRef } from "react"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { formatBlogDate, type BlogPost } from "@/lib/blog-shared"
import { SplitHeading } from "@/components/motion/split-heading"
import { SectionLabel } from "@/components/motion/section-label"
import { Reveal, revealEase } from "@/components/motion/reveal"
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap"

/** Image that unmasks (clip-path) on view and drifts with scroll. */
export function RevealImage({ src, alt, className = "", sizes }: { src: string; alt: string; className?: string; sizes?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.fromTo(
        ref.current,
        { clipPath: "inset(12% 12% 12% 12%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.4,
          ease: "expo.out",
          scrollTrigger: { trigger: ref.current, start: "top 85%", once: true },
        },
      )
      gsap.fromTo(
        "[data-parallax]",
        { yPercent: -6 },
        { yPercent: 6, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } },
      )
    },
    { scope: ref },
  )

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <div data-parallax className="absolute -inset-y-[8%] inset-x-0">
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105" />
      </div>
    </div>
  )
}

function FeaturedPost({ post }: { post: BlogPost }) {
  return (
    <Link href={`/blog/${post.slug}`} className="group block">
      <article>
        <RevealImage src={post.image} alt={post.title} className="aspect-[16/10]" sizes="(min-width: 1024px) 55vw, 100vw" />
        <div className="mt-6 flex items-center gap-3">
          <span className="coord-label text-secondary">{post.category}</span>
          <span className="coord-label text-muted-foreground">
            {formatBlogDate(post.publishedAt)} · {post.readTime}
          </span>
        </div>
        <h3 className="mt-3 flex items-start justify-between gap-6 text-2xl font-semibold leading-tight tracking-tight text-foreground md:text-3xl">
          <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-700 group-hover:bg-[length:100%_1px]">
            {post.title}
          </span>
          <ArrowUpRight className="mt-1 h-6 w-6 shrink-0 text-secondary transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" />
        </h3>
        <p className="mt-3 line-clamp-2 max-w-2xl text-muted-foreground">{post.excerpt}</p>
      </article>
    </Link>
  )
}

function ListPost({ post, index }: { post: BlogPost; index: number }) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay: index * 0.08, ease: revealEase }}
      className="border-t border-border last:border-b"
    >
      <Link href={`/blog/${post.slug}`} className="group grid grid-cols-[96px_1fr] gap-5 py-6 sm:grid-cols-[128px_1fr]">
        <div className="relative aspect-square overflow-hidden">
          <Image src={post.image} alt={post.title} fill sizes="128px" className="object-cover transition-transform duration-700 group-hover:scale-110" />
        </div>
        <div className="min-w-0">
          <span className="coord-label text-secondary">{post.category}</span>
          <h3 className="mt-2 line-clamp-2 font-semibold leading-snug text-foreground transition-colors group-hover:text-secondary">
            {post.title}
          </h3>
          <span className="coord-label mt-3 block text-muted-foreground">
            {formatBlogDate(post.publishedAt)} · {post.readTime}
          </span>
        </div>
      </Link>
    </motion.li>
  )
}

export function BlogSection({ posts }: { posts: BlogPost[] }) {
  return (
    <section id="blog" className="relative overflow-hidden bg-background py-24 lg:py-32">
      <div className="container relative z-10 mx-auto px-4 lg:px-8">
        <div className="mb-14 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <SectionLabel index="03">Blog y recursos</SectionLabel>
            <SplitHeading className="type-headline mt-6 text-foreground">Contenido que explica los servicios</SplitHeading>
          </div>
          <Reveal delay={0.15} className="max-w-sm">
            <p className="text-muted-foreground">
              Guías y artículos técnicos para clientes, residentes e interventorías.
            </p>
            <Link href="/blog" className="group mt-4 inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-secondary">
              Ver todos los artículos
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        <div className="grid items-start gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
          {posts[0] ? <FeaturedPost post={posts[0]} /> : null}
          <ol>
            {posts.slice(1, 5).map((post, index) => (
              <ListPost key={post.slug} post={post} index={index} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
