import { ServiceNavigationPending } from "@/components/shared/service-navigation-pending"
import { LoadingImage } from "@/components/shared/loading-image"
import { HomeSectionReveal } from "@/components/shared/home-section-reveal"
import { serviceBadges, serviceCatalog } from "@/config/service-catalog"
import { ButtonLink } from "@/components/shared/button-link"
import { HomeBadge } from "@/components/shared/home-badge"
import { Separator } from "@/components/ui/separator"

const services = [
  {
    id: "landing-pages",
    image: "landing",
  },
  {
    id: "corporate-websites",
    image: "corporate",
  },
  {
    id: "ecommerce",
    image: "ecommerce",
  },
  {
    id: "telegram",
    image: "telegram",
  },
] as const

export function HomeServices() {
  return (
    <div>
      <h2 className="home-section-title mb-12 md:mb-16">
        <HomeSectionReveal text="Что мы делаем" />
      </h2>
      {services.map(({ id, image }) => {
        const service = serviceCatalog[id]
        return (
          <article
            className="home-service-panel"
            key={id}
            aria-labelledby={`home-service-${id}`}
          >
            <Separator />
            <div className="grid items-stretch gap-8 py-10 lg:grid-cols-2 lg:gap-12 lg:py-12">
              <div className="relative aspect-[3/2] self-start overflow-hidden rounded-3xl bg-card">
                <LoadingImage
                  src={`/images/services/covers/${image}.webp`}
                  alt=""
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
              <div className="flex min-w-0 flex-col items-start justify-center gap-5">
                <h3
                  id={`home-service-${id}`}
                  className="text-3xl font-medium tracking-tight sm:text-4xl lg:text-5xl"
                >
                  {service.shortTitle}
                </h3>
                <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                  {service.description}
                </p>
                <ul
                  className="flex flex-wrap gap-2"
                  aria-label="Возможности услуги"
                >
                  {serviceBadges[id].map((feature) => (
                    <li key={feature}>
                      <HomeBadge>{feature}</HomeBadge>
                    </li>
                  ))}
                </ul>
                <ButtonLink
                  href={`/services/${id}`}
                  className="w-full sm:w-auto"
                  aria-label={`${service.shortTitle} — ${service.priceLabel}`}
                >
                  {service.priceLabel}
                  <ServiceNavigationPending />
                </ButtonLink>
              </div>
            </div>
          </article>
        )
      })}
    </div>
  )
}
