import { MarketingHero } from "@/components/shared/marketing-hero"
import { ButtonLink } from "@/components/shared/button-link"
import { homeMetadata, organizationJsonLd, websiteJsonLd } from "@/lib/seo"
import { Section } from "@/components/layout/section"
import { DeliveryProcess } from "@/components/shared/delivery-process"
import { LatestProjects } from "@/components/shared/latest-projects"
import { HomeServices } from "@/components/shared/home-services"
import { WhyPulsarWeb } from "@/components/shared/why-pulsarweb"
import { HomeSectionReveal } from "@/components/shared/home-section-reveal"
import { HomeBadge } from "@/components/shared/home-badge"

export const metadata = homeMetadata()

export default function Page() {
  return (
    <div className="homepage">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: websiteJsonLd() }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: organizationJsonLd() }}
      />
      <MarketingHero labelledBy="hero-title">
        <HomeBadge className="bg-transparent" large>Веб студия</HomeBadge>
        <h1
          id="hero-title"
          className="home-hero-title break-normal hyphens-none"
        >
          <HomeSectionReveal text="Сайты, которые приносят" className="inline" />
          <br className="hidden lg:block" />{" "}
          <HomeSectionReveal text="заявки и продажи" className="inline" />
        </h1>
        <p className="hero-intro-description max-w-md text-lg leading-relaxed text-foreground/90">
          От идеи до запуска
        </p>
        <div className="hero-intro-actions flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:justify-center">
          <ButtonLink href="/start">Обсудить проект</ButtonLink>
          <ButtonLink href="/cases" variant="outline">
            Посмотреть кейсы
          </ButtonLink>
        </div>
      </MarketingHero>
      <Section className="pt-10 md:pt-14" id="services">
        <HomeServices />
      </Section>
      <Section className="dark home-dark-panel text-foreground" id="process">
        <h2 className="home-section-title mb-12 text-left md:mb-20 md:text-center">
          <HomeSectionReveal text="Как мы работаем" />
        </h2>
        <DeliveryProcess />
      </Section>
      <Section id="projects">
        <h2 className="home-section-title mb-12 md:mb-16">
          <HomeSectionReveal text="Наши кейсы" />
        </h2>
        <LatestProjects loadMore />
      </Section>
      <WhyPulsarWeb />
    </div>
  )
}
