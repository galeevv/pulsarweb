import { ServiceHeroLayout } from "@/components/shared/service-hero-layout"
import { Skeleton } from "@/components/ui/skeleton"

export function ServicePageLoading() {
  return (
    <div data-service-page-loading="">
      <p id="service-loading-title" role="status" className="sr-only">Загружаем страницу услуги…</p>
      <ServiceHeroLayout
        labelledBy="service-loading-title"
        loading
        media={<Skeleton className="absolute inset-0 rounded-none bg-foreground/5" />}
      >
        <Skeleton className="h-7 w-40 rounded-full" />
        <div className="home-hero-title w-full">
          <Skeleton className="mx-auto h-[1em] w-[min(100%,7em)] lg:mx-0" />
        </div>
        <div className="grid w-full max-w-md justify-items-center gap-2 lg:justify-items-start">
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-3/4" />
        </div>
        <div className="flex items-end gap-4">
          <Skeleton className="h-8 w-32" />
          <Skeleton className="h-4 w-24" />
        </div>
        <Skeleton className="h-12 w-full rounded-full sm:w-44" />
      </ServiceHeroLayout>
    </div>
  )
}
