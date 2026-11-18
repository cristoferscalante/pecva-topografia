"use client"

import Image from "next/image"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { useMemo, useState } from "react"
import { ArrowRight } from "lucide-react"
import { type BlogPost, formatBlogDate, normalizeBlogCategory, BLOG_CATEGORIES } from "@/lib/blog-shared"

const PAGE_SIZE = 9

function BlogCard({ post, index }: { post: BlogPost; index: number }) {
  const category = normalizeBlogCategory(post.category)

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.6, delay: (index % PAGE_SIZE) * 0.05, ease: [0.16, 1, 0.3, 1] }}
      className="group flex h-full flex-col"
    >
      <Link href={`/blog/${post.slug}`} className="relative block aspect-[16/10] overflow-hidden">
        <Image
          src={post.image}
          alt={post.title}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
        />
        <span className="absolute inset-0 bg-secondary/0 mix-blend-multiply transition-colors duration-500 group-hover:bg-secondary/15" />
      </Link>

      <div className="flex flex-grow flex-col pt-5">
        <div className="coord-label mb-3 flex flex-wrap items-center gap-3 text-muted-foreground">
          <span className="text-secondary">{category.label}</span>
          <span>{formatBlogDate(post.publishedAt)}</span>
          <span>{post.readTime}</span>
        </div>
        <h2 className="mb-2 text-xl font-semibold leading-snug tracking-tight text-foreground">
          <Link href={`/blog/${post.slug}`} className="transition-colors hover:text-secondary">
            {post.title}
          </Link>
        </h2>
        <p className="mb-5 flex-grow text-sm leading-relaxed text-muted-foreground line-clamp-2">{post.excerpt}</p>
        <Link
          href={`/blog/${post.slug}`}
          className="mt-auto inline-flex items-center justify-between border-t border-border pt-4 text-sm font-semibold text-foreground transition-colors hover:text-secondary"
        >
          Leer artículo
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>
    </motion.article>
  )
}

export function BlogCatalog({ posts }: { posts: BlogPost[] }) {
  const [activeCategory, setActiveCategory] = useState<string>("todos")
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  const categoryCounts = useMemo(() => {
    const counts = new Map<string, number>()
    for (const post of posts) {
      const id = normalizeBlogCategory(post.category).id
      counts.set(id, (counts.get(id) ?? 0) + 1)
    }
    return counts
  }, [posts])

  const filtered = useMemo(() => {
    if (activeCategory === "todos") return posts
    return posts.filter((p) => normalizeBlogCategory(p.category).id === activeCategory)
  }, [posts, activeCategory])

  const visible = filtered.slice(0, visibleCount)

  function handleCategoryChange(id: string) {
    setActiveCategory(id)
    setVisibleCount(PAGE_SIZE)
  }

  return (
    <div>
      <div className="mb-12 flex flex-wrap items-center gap-2 border-b border-border pb-6">
        {[{ id: "todos", label: `Todos (${posts.length})` }, ...BLOG_CATEGORIES.filter((c) => categoryCounts.get(c.id)).map((c) => ({ id: c.id, label: `${c.label} (${categoryCounts.get(c.id)})` }))].map(
          (cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleCategoryChange(cat.id)}
              className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                activeCategory === cat.id ? "text-background" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {activeCategory === cat.id && (
                <motion.span
                  layoutId="activeBlogCategory"
                  className="absolute inset-0 rounded-full bg-foreground"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10">{cat.label}</span>
            </button>
          )
        )}
      </div>

      <motion.div layout className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((post, index) => (
            <BlogCard key={post.slug} post={post} index={index} />
          ))}
        </AnimatePresence>
      </motion.div>

      {visibleCount < filtered.length && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setVisibleCount((v) => v + PAGE_SIZE)}
            className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-secondary hover:text-secondary"
          >
            Cargar más artículos ({filtered.length - visibleCount} restantes)
          </button>
        </div>
      )}
    </div>
  )
}
