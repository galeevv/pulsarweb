import { CaseHeroLayout } from "@/components/shared/case-hero-layout"
import { Skeleton } from "@/components/ui/skeleton"

export function CaseStudyLoading() {
  return (
    <div data-case-study-loading="">
      <p id="case-loading-title" role="status" className="sr-only">Загружаем кейс…</p>
      <CaseHeroLayout
        labelledBy="case-loading-title"
        loading
        media={<Skeleton className="absolute inset-0 rounded-none bg-foreground/5" />}
      >
        <div className="flex gap-2">
          <Skeleton className="h-7 w-24 rounded-full" />
          <Skeleton className="h-7 w-32 rounded-full" />
        </div>
        <div className="home-hero-title w-full">
          <Skeleton className="h-[1em] w-[min(100%,4.5em)] mx-auto lg:mx-0" />
        </div>
        <div className="hero-intro-description grid w-full max-w-md justify-items-center gap-2 lg:justify-items-start">
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-3/5" />
        </div>
        <div className="hero-intro-actions flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Skeleton className="h-12 w-full rounded-full sm:w-48" />
          <Skeleton className="h-12 w-full rounded-full sm:w-36" />
        </div>
      </CaseHeroLayout>
    </div>
  )
}
