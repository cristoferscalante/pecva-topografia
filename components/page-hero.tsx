import Link from "next/link"
import type { ReactNode } from "react"
import { ContourBackground } from "@/components/contour-background"
import { SplitHeading } from "@/components/motion/split-heading"
import { Reveal } from "@/components/motion/reveal"
import { cn } from "@/lib/utils"

type Crumb = { label: string; href?: string }

type PageHeroProps = {
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  breadcrumbs?: Crumb[]
  children?: ReactNode
  dark?: boolean
  size?: "lg" | "md"
  className?: string
}

/** Shared interior-page header: mono breadcrumb, split headline, drawn isolines. */
export function PageHero({ eyebrow, title, description, breadcrumbs, children, dark = false, size = "lg", className }: PageHeroProps) {
  return (
    <section className={cn("grid-bg relative overflow-hidden border-b border-border", dark && "section-dark", className)}>
      <ContourBackground variant={size === "lg" ? "hero" : "subtle"} tone={dark ? "light" : "brand"} />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-background via-background/70 to-transparent [.section-dark_&]:from-[var(--ink)] [.section-dark_&]:via-[color-mix(in_oklch,var(--ink)_70%,transparent)]" />

      <div className={cn("container relative z-10 mx-auto px-4 lg:px-8", size === "lg" ? "pb-20 pt-36 lg:pb-28 lg:pt-44" : "pb-14 pt-32 lg:pb-16 lg:pt-36")}>
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="coord-label mb-10 flex flex-wrap items-center gap-2 text-muted-foreground">
            {breadcrumbs.map((c, i) => (
              <span key={c.label} className="flex items-center gap-2">
                {i > 0 && <span className="text-border">/</span>}
                {c.href ? (
                  <Link href={c.href} className="transition-colors hover:text-secondary">
                    {c.label}
                  </Link>
                ) : (
                  <span className="text-foreground">{c.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        <div className="coord-label flex items-center gap-3 text-secondary">
          <span className="h-px w-8 bg-current" />
          {eyebrow}
        </div>
        <SplitHeading as="h1" immediate className={cn("mt-6 max-w-5xl text-foreground", size === "lg" ? "type-display" : "type-headline")}>
          {title}
        </SplitHeading>
        {description && (
          <Reveal delay={0.35}>
            <div className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">{description}</div>
          </Reveal>
        )}
        {children && <Reveal delay={0.5}>{children}</Reveal>}
      </div>
    </section>
  )
}
