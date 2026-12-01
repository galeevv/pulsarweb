import type { ReactNode } from "react"
import { MarketingHero } from "@/components/shared/marketing-hero"

export function CaseHeroLayout({
  children,
  media,
  labelledBy,
  loading = false,
}: {
  children: ReactNode
  media: ReactNode
  labelledBy: string
  loading?: boolean
}) {
  return (
    <MarketingHero labelledBy={labelledBy} withBackground={!loading}>
      <div
        aria-hidden={loading || undefined}
        className="grid w-full items-center justify-items-center gap-7 lg:grid-cols-2 lg:gap-12 xl:gap-16"
      >
        <div className="flex min-w-0 w-full flex-col items-center sm:gap-8 lg:items-start lg:text-left">
          {children}
        </div>
        <div className="marketing-surface relative aspect-video w-full max-w-[42rem] overflow-hidden bg-muted ring-1 ring-border">
          {media}
        </div>
      </div>
    </MarketingHero>
  )
}
