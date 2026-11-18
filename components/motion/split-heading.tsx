"use client"

import { useRef, type ElementType, type ReactNode } from "react"
import { cn } from "@/lib/utils"
import { gsap, SplitText, useGSAP, prefersReducedMotion } from "@/lib/gsap"

type SplitHeadingProps = {
  as?: ElementType
  children: ReactNode
  className?: string
  /** Animate immediately on mount instead of on scroll into view */
  immediate?: boolean
  delay?: number
}

/**
 * Headline whose lines rise from a mask. The real text is server-rendered,
 * SplitText only wraps it on the client, so SEO and no-JS stay intact.
 */
export function SplitHeading({ as: Tag = "h2", children, className, immediate = false, delay = 0 }: SplitHeadingProps) {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const el = ref.current
      if (!el || prefersReducedMotion()) return

      let split: SplitText | undefined
      document.fonts.ready.then(() => {
        split = SplitText.create(el, {
          type: "lines,words",
          linesClass: "split-line",
          autoSplit: true,
          onSplit(self) {
            return gsap.from(self.words, {
              yPercent: 110,
              opacity: 0,
              duration: 1.1,
              ease: "expo.out",
              stagger: 0.045,
              delay,
              scrollTrigger: immediate ? undefined : { trigger: el, start: "top 85%", once: true },
            })
          },
        })
      })

      return () => split?.revert()
    },
    { scope: ref },
  )

  return (
    <Tag ref={ref} className={cn(className)}>
      {children}
    </Tag>
  )
}
