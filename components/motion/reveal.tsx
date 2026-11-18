"use client"

import { motion, type HTMLMotionProps } from "framer-motion"

type RevealProps = HTMLMotionProps<"div"> & {
  delay?: number
  y?: number
}

export const revealEase = [0.16, 1, 0.3, 1] as const

/** Standard fade/rise-on-view wrapper used across the site. */
export function Reveal({ delay = 0, y = 28, children, ...rest }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, delay, ease: revealEase }}
      {...rest}
    >
      {children}
    </motion.div>
  )
}

/** Stagger container + item pair for grids/lists. */
export const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
}

export const staggerItem = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: revealEase } },
}
