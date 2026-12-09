import type { ReactNode } from "react"
import { MarketingHero } from "@/components/shared/marketing-hero"

export function ServiceHeroLayout({ labelledBy, loading = false, media, children }: {
  labelledBy: string
  loading?: boolean
  media: ReactNode
  children: ReactNode
}) {
  return (
    <MarketingHero labelledBy={labelledBy} withBackground={!loading}>
      <div
        aria-hidden={loading || undefined}
        className="grid w-full items-center justify-items-center gap-8 lg:grid-cols-2 lg:gap-12"
      >
        <div className="flex w-full min-w-0 flex-col items-center gap-5 lg:items-start lg:text-left">
          {children}
        </div>
        <div className="marketing-surface relative aspect-video w-full max-w-[42rem] overflow-hidden bg-muted ring-1 ring-border">
          {media}
        </div>
      </div>
    </MarketingHero>
  )
}
