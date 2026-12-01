import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Image from "next/image"
import { ArrowDown, Globe, type LucideIcon } from "lucide-react"
import { Section } from "@/components/layout/section"
import { ButtonLink } from "@/components/shared/button-link"
import { HomeBadge } from "@/components/shared/home-badge"
import { HomeHeroSurface } from "@/components/shared/home-hero-surface"
import { HomeSectionReveal } from "@/components/shared/home-section-reveal"
import { CaseHeroLayout } from "@/components/shared/case-hero-layout"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { ProjectScreenRows, type ProjectScreen } from "@/components/shared/project-screen-rows"

type CaseStudy = {
  title: string
  description: string
  badges: readonly string[]
  cover: { src: string; alt: string }
  productLink?: { href: string; label: string; newTab?: boolean }
  challenge: { lead: string; detail: string }
  screens?: readonly ProjectScreen[]
  features: readonly { title: string; description: string; icon: LucideIcon }[]
  technologies: readonly { title: string; items: readonly string[] }[]
  cta: { title: string; description: string; href: string }
}

export function CaseStudyPage({ study }: { study: CaseStudy }) {
  return (
    <div data-case-study="">
      <CaseHeroLayout
        labelledBy="case-title"
        media={
          <Image
            src={study.cover.src}
            alt={study.cover.alt}
            fill
            loading="eager"
            sizes="(max-width: 703px) calc(100vw - 32px), (max-width: 1023px) 672px, (max-width: 1400px) 50vw, 672px"
            className="object-cover"
          />
        }
      >
        <ul aria-label="Категории кейса" className="flex flex-wrap justify-center gap-2 lg:justify-start">
          {study.badges.map((badge) => (
            <li key={badge}>
              <HomeBadge>{badge}</HomeBadge>
            </li>
          ))}
        </ul>
        <h1 id="case-title" className="home-hero-title break-normal hyphens-none">
          <HomeSectionReveal text={study.title} className="inline" />
        </h1>
        <p className="hero-intro-description max-w-md text-lg leading-relaxed text-foreground/90">
          {study.description}
        </p>
        <div className="hero-intro-actions flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start">
          {study.productLink && (
            <ButtonLink
              href={study.productLink.href}
              target={study.productLink.newTab ? "_blank" : undefined}
              rel={study.productLink.newTab ? "noopener noreferrer" : undefined}
            >
              <Globe data-icon="inline-start" aria-hidden="true" />
              {study.productLink.label}
            </ButtonLink>
          )}
          <a
            href="#case-challenge"
            data-slot="button"
            className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-12 px-6 has-data-[icon=inline-end]:pr-6")}
          >
            Подробнее <ArrowDown data-icon="inline-end" aria-hidden="true" />
          </a>
        </div>
      </CaseHeroLayout>

      <Section aria-labelledby="case-challenge-title" id="case-challenge" className="pt-10 text-center md:pt-14">
        <h2 id="case-challenge-title" className="home-section-title mb-8 md:mb-12">
          <HomeSectionReveal text="Задача" />
        </h2>
        <p className="mx-auto max-w-[44ch] text-balance text-[clamp(1.125rem,2.4vw,2rem)] leading-[1.35] tracking-tight">
          {study.challenge.lead}{" "}
          <span className="text-muted-foreground">{study.challenge.detail}</span>
        </p>
      </Section>

      {study.screens?.length ? (
        <Section aria-labelledby="case-screens-title">
          <h2 id="case-screens-title" className="home-section-title mb-12 md:mb-16">
            <HomeSectionReveal text="Интерфейс" />
          </h2>
          <ProjectScreenRows screens={study.screens} />
        </Section>
      ) : null}

      <Section aria-labelledby="case-result-title">
        <h2 id="case-result-title" className="home-section-title mb-12 md:mb-16">
          <HomeSectionReveal text="Результат" />
        </h2>
        <ul className="grid gap-6 lg:grid-cols-3">
          {study.features.map(({ title, description, icon: Icon }) => (
            <li key={title} className="min-w-0">
              <Card className="marketing-surface h-full bg-background ring-1 ring-border">
                <CardHeader className="gap-3">
                  <span className="mb-2 grid size-11 place-items-center rounded-xl bg-muted text-foreground" aria-hidden="true">
                    <Icon className="size-5" />
                  </span>
                  <CardTitle>
                    <h3 className="text-xl tracking-tight xl:text-2xl">{title}</h3>
                  </CardTitle>
                  <CardDescription className="text-base leading-relaxed">{description}</CardDescription>
                </CardHeader>
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      <Section aria-labelledby="case-tech-title">
        <h2 id="case-tech-title" className="home-section-title mb-12 md:mb-16">
          <HomeSectionReveal text="Технологии" />
        </h2>
        <div className="marketing-surface grid gap-7 border border-border px-6 py-7 sm:grid-cols-2 sm:p-8 lg:grid-cols-4">
          {study.technologies.map(({ title, items }) => (
            <div key={title} className="flex min-w-0 flex-col gap-3">
              <h3 className="text-sm font-medium">{title}</h3>
              <ul className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <li key={item}><HomeBadge>{item}</HomeBadge></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section className="pt-0 md:pt-0" aria-labelledby="case-cta-title">
        <div className="marketing-surface overflow-hidden bg-card">
          <HomeHeroSurface>
            <div className="flex flex-col items-start gap-5 bg-linear-to-r from-card via-card/90 to-transparent px-6 py-10 sm:p-12">
              <h2 id="case-cta-title" className="max-w-xl text-3xl font-medium tracking-tight sm:text-4xl">
                {study.cta.title}
              </h2>
              <p className="max-w-lg text-muted-foreground">{study.cta.description}</p>
              <ButtonLink href={study.cta.href} className="w-full sm:w-auto">Обсудить проект</ButtonLink>
            </div>
          </HomeHeroSurface>
        </div>
      </Section>
    </div>
  )
}
