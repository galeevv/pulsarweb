import type { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

export function CardIcon({ icon: Icon, className }: { icon: LucideIcon; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("grid size-10 shrink-0 place-items-center rounded-xl border border-border bg-background text-foreground", className)}
    >
      <Icon className="size-5" />
    </span>
  )
}
