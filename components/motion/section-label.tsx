import { cn } from "@/lib/utils"

/** "01 — SERVICIOS" style survey label used to open every section. */
export function SectionLabel({ index, children, className }: { index?: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("coord-label flex items-center gap-3 text-secondary", className)}>
      {index && <span className="text-muted-foreground">{index}</span>}
      <span className="h-px w-8 bg-current" />
      <span>{children}</span>
    </div>
  )
}
