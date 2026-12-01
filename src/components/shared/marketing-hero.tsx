import type { ReactNode } from "react"
import { Container } from "@/components/layout/container"
import { HomeHeroSurface } from "@/components/shared/home-hero-surface"
import { cn } from "@/lib/utils"

export function MarketingHero({
  children,
  labelledBy,
  framed = false,
  withBackground = true,
}: {
  children: ReactNode
  labelledBy: string
  framed?: boolean
  withBackground?: boolean
}) {
  const content = (
    <Container className="home-hero-content relative flex items-center justify-center px-4 py-24 sm:px-6 lg:px-8 xl:px-16">
      <div className="hero-intro-content flex w-full flex-col items-center gap-8 text-center">
        {children}
      </div>
    </Container>
  )

  return (
    <Container className="home-hero-shell py-3 sm:py-4 xl:max-w-none xl:px-3">
      <section
        aria-labelledby={labelledBy}
        className={cn(
          "home-hero dark relative isolate overflow-hidden rounded-3xl bg-background text-foreground sm:rounded-[2rem]",
          framed && "min-[681px]:after:pointer-events-none min-[681px]:after:absolute min-[681px]:after:inset-0 min-[681px]:after:rounded-[inherit] min-[681px]:after:border min-[681px]:after:border-border/70"
        )}
      >
        {withBackground ? <HomeHeroSurface>{content}</HomeHeroSurface> : content}
      </section>
    </Container>
  )
}
