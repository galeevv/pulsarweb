import { HomeSectionReveal } from "@/components/shared/home-section-reveal"
import { MarketingHero } from "@/components/shared/marketing-hero"
import { ButtonLink } from "@/components/shared/button-link"
import { HomeBadge } from "@/components/shared/home-badge"
import { Separator } from "@/components/ui/separator"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata(
  "О студии веб-разработки",
  "PulsarWeb разрабатывает сайты и Telegram-решения для бизнеса в России. Общайтесь напрямую с разработчиком и получите поддержку после запуска.",
  "/about"
)

const benefits = [
  { title: "Прямой контакт", description: "Общение с разработчиком" },
  { title: "Веб-аналитика", description: "Метрика и цели" },
  { title: "Запуск", description: "На вашем домене" },
  { title: "Поддержка", description: "Два месяца в подарок" },
]

export default function AboutPage() {
  return (
    <MarketingHero labelledBy="about-title">
      <div className="flex w-full flex-col items-center gap-8 text-center">
        <HomeBadge className="bg-transparent" large>О студии</HomeBadge>
        <h1
          id="about-title"
          aria-label="PulsarWeb — студия веб-разработки"
          className="home-hero-title break-normal hyphens-none"
        >
          <HomeSectionReveal text="PulsarWeb — студия веб-разработки" className="inline" />
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
          Создаём сайты, интернет-магазины и Telegram-продукты для бизнеса — от
          идеи до запуска.
        </p>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <ButtonLink href="/start">
            Обсудить проект{" "}
          </ButtonLink>
          <ButtonLink href="/cases" variant="outline">
            Наши кейсы{" "}
          </ButtonLink>
        </div>
        <div className="mt-4 w-full md:mt-8">
          <Separator />
          <dl className="grid grid-cols-1 gap-8 py-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-border">
            {benefits.map(({ title, description }) => (
              <div key={title} className="flex min-w-0 flex-col gap-2 px-4">
                <dt className="text-2xl font-medium tracking-tight">{title}</dt>
                <dd className="text-sm text-muted-foreground">{description}</dd>
              </div>
            ))}
          </dl>
          <Separator />
        </div>
      </div>
    </MarketingHero>
  )
}
