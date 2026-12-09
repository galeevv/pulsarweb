import { CardIcon } from "@/components/shared/card-icon"
import { LoadingImage } from "@/components/shared/loading-image"
import { Section } from "@/components/layout/section"
import { ButtonLink } from "@/components/shared/button-link"
import { HomeBadge } from "@/components/shared/home-badge"
import { HomeSectionReveal } from "@/components/shared/home-section-reveal"
import { LandingCardOrbit } from "@/components/shared/landing-card-orbit"
import { ServiceHeroLayout } from "@/components/shared/service-hero-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Pipeline, type PipelineNode } from "@/components/pipeline"
import { WhyPulsarWeb } from "@/components/shared/why-pulsarweb"
import { cn } from "@/lib/utils"
import { serviceCatalog } from "@/config/service-catalog"
import type { DetailService, ServiceFeature, ServicePageContent } from "@/config/service-page-content"
import { projectRequestHref } from "@/modules/leads/domain/request-config"

const deliverablesTitle = "Что мы сделаем"
const useCasesTitle = "Для каких задач подходит"
const stageIds = ["brief", "design", "build", "launch"] as const
const stageIcons = ["chat", "layers", "code", "rocket"] as const
const pipelineEdges: [string, string][] = [["brief", "design"], ["design", "build"], ["build", "launch"]]

function FeatureCards({ items, visualSide = "left" }: { items: readonly ServiceFeature[]; visualSide?: "left" | "right" }) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
      {items.map(({ title, description, icon: Icon, visual }) => (
        <li key={title} className={cn(
          "min-w-0",
          visual && "sm:col-span-2 lg:row-span-2 lg:row-start-1",
          visual && (visualSide === "right" ? "lg:col-start-3" : "lg:col-start-1")
        )}>
          <Card size={visual ? "default" : "sm"} className={cn(
            "marketing-surface h-full bg-card ring-1 ring-border",
            visual && "gap-4 sm:grid sm:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] sm:items-center"
          )}>
            <CardHeader className={cn("gap-3", visual && "max-sm:order-last")}>
              <CardIcon icon={Icon} />
              <CardTitle><h3 className="text-xl tracking-tight">{title}</h3></CardTitle>
              <CardDescription className="max-w-md text-base leading-relaxed">{description}</CardDescription>
            </CardHeader>
            {visual && <LandingCardOrbit {...visual} className="h-28 sm:h-40 lg:h-56" />}
          </Card>
        </li>
      ))}
    </ul>
  )
}

export function ServicePageTemplate({ serviceId, content }: {
  serviceId: DetailService
  content: ServicePageContent
}) {
  const service = serviceCatalog[serviceId]
  const requestHref = projectRequestHref(serviceId)
  const { image, duration, requestLabel, launchedTitle, useCases, deliverables, basePriceItems, stages } = content
  const pipelineNodes: PipelineNode[] = stages.map(([title, description, status], index) => ({
    id: stageIds[index], icon: stageIcons[index], title, description, status,
  }))

  return (
    <>
      <ServiceHeroLayout
        labelledBy="service-title"
        media={
          <LoadingImage
            src={image.src}
            alt={image.alt}
            fill
            loading="eager"
            sizes="(max-width: 703px) calc(100vw - 32px), (max-width: 1023px) 672px, (max-width: 1400px) 50vw, 672px"
            className="object-cover"
          />
        }
      >
        <HomeBadge className="bg-transparent">{content.badge ?? "Разработка под ключ"}</HomeBadge>
        <h1 id="service-title" aria-label={service.shortTitle} className="home-hero-title break-normal hyphens-none">
          <HomeSectionReveal text={service.shortTitle} className="inline" />
        </h1>
        <p className="max-w-md text-base leading-relaxed text-foreground/90 sm:text-lg">
          {service.description}
        </p>
        <div className="flex flex-wrap items-baseline justify-center gap-x-4 gap-y-1 lg:justify-start">
          <p className="text-2xl font-medium tracking-tight sm:text-3xl">{service.priceLabel}</p>
          <p className="text-sm text-muted-foreground">{duration}</p>
        </div>
        {"priceNote" in service && <p className="text-sm text-muted-foreground">{service.priceNote}</p>}
        <ButtonLink href={requestHref} className="w-full sm:w-auto">{requestLabel}</ButtonLink>
      </ServiceHeroLayout>

      <Section aria-labelledby="landing-use-cases">
        <h2 id="landing-use-cases" aria-label={useCasesTitle} className="home-section-title mb-12 md:mb-16">
          <HomeSectionReveal text={useCasesTitle} />
        </h2>
        <FeatureCards items={useCases} visualSide="right" />
      </Section>

      <Section aria-labelledby="landing-turnkey">
        <h2 id="landing-turnkey" aria-label={deliverablesTitle} className="home-section-title mb-12 max-w-4xl text-balance md:mb-16">
          <HomeSectionReveal text={deliverablesTitle} />
        </h2>
        <FeatureCards items={deliverables} />
        <Card className="marketing-surface mt-6 gap-0 bg-card pb-2 ring-1 ring-border sm:pb-3">
          <CardHeader className="sm:[--card-spacing:--spacing(8)]">
            <CardTitle><h3 className="text-xl tracking-tight max-sm:text-center">Этапы работы</h3></CardTitle>
          </CardHeader>
          <div className="@container mx-2 sm:mx-3">
            <Pipeline
              nodes={pipelineNodes}
              edges={pipelineEdges}
              ariaLabel={`${content.ongoingSupport ? "Этапы работы" : "Этапы проекта"}: ${stages.map(([title]) => title).join(", ")}`}
              theme="dark"
              accentColor="var(--primary)"
              fallback={
                <ol className="absolute inset-0 grid content-center gap-3 px-3 @min-[744px]:grid-cols-4 @min-[744px]:gap-4 sm:px-4">
                  {pipelineNodes.map(({ id, title, description }, index) => (
                    <li key={id} className="flex min-w-0 items-center gap-3 rounded-xl border border-border bg-background px-3 py-2">
                      <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-muted text-xs text-muted-foreground" aria-hidden="true">
                        {index + 1}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-medium">{title}</p>
                        <p className="text-xs text-muted-foreground">{description}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              }
              height={110}
              className="min-h-[388px] @min-[744px]:min-h-[110px]"
            />
          </div>
        </Card>
      </Section>

      <Section aria-labelledby="landing-price">
        <h2 id="landing-price" aria-label="Из чего складывается стоимость" className="home-section-title mb-12 md:mb-16">
          <HomeSectionReveal text="Из чего складывается стоимость" />
        </h2>
        <div className="grid gap-6 lg:grid-cols-5">
          <Card className="marketing-surface bg-card ring-1 ring-border lg:col-span-3">
            <CardContent className="grid gap-3 sm:[--card-spacing:--spacing(8)]">
              <h3 className="text-xl font-medium tracking-tight">В базовую стоимость входит</h3>
              <dl className="divide-y divide-border">
                {basePriceItems.map(({ title, description }) => (
                  <div key={title} className="grid gap-1 py-3 last:pb-0 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-5">
                    <dt className="text-base font-medium">{title}</dt>
                    <dd className="text-sm leading-relaxed text-muted-foreground sm:text-base">{description}</dd>
                  </div>
                ))}
              </dl>
            </CardContent>
          </Card>
          <Card className="marketing-surface justify-end bg-card ring-1 ring-border lg:col-span-2">
            <LandingCardOrbit look="bands" className="min-h-40 flex-1" />
            <CardHeader className="gap-3 sm:[--card-spacing:--spacing(8)]">
              <p className="text-sm text-muted-foreground">Базовая стоимость</p>
              <CardTitle className="text-3xl tracking-tight sm:text-4xl">{service.priceLabel}</CardTitle>
              <CardDescription className="text-base leading-relaxed">
                {"priceNote" in service ? service.priceNote : content.ongoingSupport ? "Стоимость согласуем после проверки проекта." : "Состав проекта и смету согласуем до начала разработки."}
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </Section>

      <WhyPulsarWeb
        requestHref={requestHref}
        requestLabel={requestLabel}
        launchedTitle={launchedTitle}
        ongoingSupport={content.ongoingSupport}
        className="pt-0 md:pt-0"
      />
    </>
  )
}
