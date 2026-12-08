import { LoadingImage } from "@/components/shared/loading-image"
import { CodeXml, Globe, LayoutTemplate, Plug, Search, Send, SlidersHorizontal, type LucideIcon } from "lucide-react"
import { Section } from "@/components/layout/section"
import { ButtonLink } from "@/components/shared/button-link"
import { HomeBadge } from "@/components/shared/home-badge"
import { HomeSectionReveal } from "@/components/shared/home-section-reveal"
import { LandingCardOrbit } from "@/components/shared/landing-card-orbit"
import { MarketingHero } from "@/components/shared/marketing-hero"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Pipeline, type PipelineNode } from "@/components/pipeline"
import { WhyPulsarWeb } from "@/components/shared/why-pulsarweb"
import { cn } from "@/lib/utils"
import { serviceCatalog } from "@/config/service-catalog"
import { projectRequestHref } from "@/modules/leads/domain/request-config"

const service = serviceCatalog["landing-pages"]
const requestHref = projectRequestHref("landing-pages")

const cycleTitle = "Полный цикл — в одном проекте"
const readyTitle = "После запуска всё уже настроено"

const pipelineNodes: PipelineNode[] = [
  { id: "brief", title: "Задача", description: "Цель и аудитория", status: "Задача согласована", icon: "chat" },
  { id: "design", title: "Дизайн", description: "Структура и макет", status: "Макет готов", icon: "layers" },
  { id: "build", title: "Разработка", description: "Вёрстка и формы", status: "Лендинг собран", icon: "code" },
  { id: "launch", title: "Запуск", description: "Домен и аналитика", status: "Сайт опубликован", icon: "rocket" },
]

const pipelineEdges: [string, string][] = [
  ["brief", "design"],
  ["design", "build"],
  ["build", "launch"],
]

type Feature = { title: string; description: string; icon: LucideIcon; wide?: boolean }

const turnkeyItems: Feature[] = [
  { title: "Разработка", description: "Адаптивная вёрстка, быстрая загрузка и технологии под задачу.", icon: CodeXml, wide: true },
  { title: "Интеграции", description: "Формы заявок, Telegram, email, CRM и другие нужные сервисы.", icon: Plug },
  { title: "Запуск", description: "Подключаем домен, настраиваем HTTPS и сервер, публикуем сайт.", icon: Globe },
]

const readyItems = [
  { title: "Telegram", description: "Получайте заявки и важные события прямо в Telegram.", icon: Send },
  { title: "Панель управления", description: "Добавляем управление контентом или данными, когда это нужно проекту.", icon: SlidersHorizontal },
  { title: "Техническое SEO", description: "Настраиваем метаданные, sitemap, robots.txt и семантику страниц.", icon: Search },
  { title: "Яндекс Метрика", description: "Подключаем счётчик и цели, чтобы отслеживать заявки и рекламный трафик.", icon: LayoutTemplate },
]

const costFactors = [
  { title: "Проектирование и дизайн", description: "Структура, оффер, прототип, интерфейс и адаптивные версии." },
  { title: "Разработка", description: "Вёрстка, формы, серверная часть и логика, нужная проекту." },
  { title: "Интеграции", description: "Telegram, CRM, email и подключение внешних API." },
  { title: "Аналитика", description: "Яндекс Метрика, цели, UTM и подготовка к рекламному трафику." },
  { title: "Инфраструктура и запуск", description: "Домен, сервер, HTTPS, публикация и настройка рабочего окружения." },
  { title: "Дополнительная функциональность", description: "Панель управления, нестандартные интеграции и расширенная бизнес-логика." },
]

function FeatureCards({ items, className }: { items: Feature[]; className?: string }) {
  return (
    <ul className={cn("grid gap-6 sm:grid-cols-2", className)}>
      {items.map(({ title, description, icon: Icon, wide }) => (
        <li key={title} className={cn("min-w-0", wide && "sm:col-span-2")}>
          <Card className="marketing-surface h-full bg-card ring-1 ring-border">
            <CardHeader className="gap-3">
              <div className="mb-2 grid size-10 place-items-center rounded-xl bg-background text-foreground">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <CardTitle><h3 className="text-xl tracking-tight">{title}</h3></CardTitle>
              <CardDescription className="max-w-md text-base leading-relaxed">{description}</CardDescription>
            </CardHeader>
          </Card>
        </li>
      ))}
    </ul>
  )
}

export function LandingService() {
  return (
    <>
      <MarketingHero labelledBy="service-title">
        <div className="grid w-full items-center justify-items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="flex w-full min-w-0 flex-col items-center gap-5 lg:items-start lg:text-left">
            <HomeBadge className="bg-transparent">Разработка под ключ</HomeBadge>
            <h1 id="service-title" aria-label={service.shortTitle} className="home-hero-title break-normal hyphens-none">
              <HomeSectionReveal text={service.shortTitle} className="inline" />
            </h1>
            <p className="max-w-md text-base leading-relaxed text-foreground/90 sm:text-lg">
              {service.description}
            </p>
            <div className="flex flex-wrap items-baseline justify-center gap-x-4 gap-y-1 lg:justify-start">
              <p className="text-2xl font-medium tracking-tight sm:text-3xl">{service.priceLabel}</p>
              <p className="text-sm text-muted-foreground">от 7 рабочих дней</p>
            </div>
            <ButtonLink href={requestHref} className="w-full sm:w-auto">Заказать лендинг</ButtonLink>
          </div>
          <div className="marketing-surface relative aspect-video w-full max-w-[42rem] overflow-hidden bg-muted ring-1 ring-border">
            <LoadingImage
              src="/images/services/covers/landing.webp"
              alt="Пример лендинга на ноутбуке"
              fill
              loading="eager"
              sizes="(max-width: 703px) calc(100vw - 32px), (max-width: 1023px) 672px, (max-width: 1400px) 50vw, 672px"
              className="object-cover"
            />
          </div>
        </div>
      </MarketingHero>

      <Section aria-labelledby="landing-turnkey">
        <div className="mb-12 flex flex-col gap-5 md:mb-16">
          <h2 id="landing-turnkey" aria-label={cycleTitle} className="home-section-title max-w-4xl text-balance">
            <HomeSectionReveal text={cycleTitle} />
          </h2>
          <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            От первой задачи до опубликованного лендинга с аналитикой и готовностью к рекламе
          </p>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="marketing-surface flex min-h-0 flex-col gap-0 bg-muted pb-0 ring-0">
            <CardHeader className="gap-3 sm:[--card-spacing:--spacing(8)]">
              <CardTitle><h3 className="text-2xl tracking-tight sm:text-3xl">Структура и дизайн</h3></CardTitle>
              <CardDescription className="max-w-md text-base leading-relaxed">
                Продумываем оффер, сценарий страницы и интерфейс под конкретную аудиторию.
              </CardDescription>
            </CardHeader>
            <LandingCardOrbit
              look="gyroscope"
              fallback="/images/services/approach/structure.webp"
              className="mt-4 aspect-video min-h-48 flex-1 lg:min-h-64"
            />
          </Card>
          <FeatureCards items={turnkeyItems} />
        </div>
        <Card className="marketing-surface mt-6 gap-0 bg-card pb-2 ring-1 ring-border sm:pb-3">
          <CardHeader className="sm:[--card-spacing:--spacing(8)]">
            <CardTitle><h3 className="text-xl tracking-tight">Этапы работы</h3></CardTitle>
          </CardHeader>
          <div className="@container mx-2 sm:mx-3">
            <Pipeline
              nodes={pipelineNodes}
              edges={pipelineEdges}
              ariaLabel="Этапы проекта: задача, дизайн, разработка, запуск"
              theme="dark"
              accentColor="var(--primary)"
              height={110}
              className="min-h-[388px] @min-[744px]:min-h-[110px]"
            />
          </div>
        </Card>
      </Section>

      <Section aria-labelledby="landing-ready">
        <div className="mb-12 flex flex-col gap-5 md:mb-16">
          <h2 id="landing-ready" aria-label={readyTitle} className="home-section-title max-w-4xl text-balance">
            <HomeSectionReveal text={readyTitle} />
          </h2>
          <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Лендинг готов принимать трафик и заявки. Настройку сервера, форм и аналитики берём на себя.
          </p>
        </div>
        <div className="grid gap-6 lg:grid-cols-12">
          <Card className="marketing-surface flex min-h-0 flex-col gap-0 bg-muted pb-0 ring-0 lg:col-span-6 lg:col-start-7 lg:row-start-1">
            <CardHeader className="gap-3 sm:[--card-spacing:--spacing(8)]">
              <CardTitle><h3 className="text-2xl tracking-tight sm:text-3xl">Современный стек</h3></CardTitle>
              <CardDescription className="max-w-md text-base leading-relaxed">
                Next.js, React и TypeScript для быстрой и поддерживаемой страницы.
              </CardDescription>
            </CardHeader>
            <LandingCardOrbit
              look="armillary"
              fallback="/images/services/approach/speed.webp"
              className="mt-4 aspect-video min-h-48 flex-1 lg:min-h-64"
            />
          </Card>
          <FeatureCards items={readyItems} className="lg:col-span-6 lg:col-start-1 lg:row-start-1" />
        </div>
      </Section>

      <Section aria-labelledby="landing-price">
        <h2 id="landing-price" aria-label="Из чего складывается стоимость" className="home-section-title mb-12 md:mb-16">
          <HomeSectionReveal text="Из чего складывается стоимость" />
        </h2>
        <div className="grid gap-6 lg:grid-cols-12">
          <Card className="marketing-surface bg-card ring-1 ring-border lg:col-span-8">
            <CardContent className="sm:[--card-spacing:--spacing(8)]">
              <dl className="divide-y divide-border">
                {costFactors.map(({ title, description }) => (
                  <div key={title} className="grid gap-1 py-3 first:pt-0 last:pb-0 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-5">
                    <dt className="text-base font-medium">{title}</dt>
                    <dd className="text-sm leading-relaxed text-muted-foreground sm:text-base">{description}</dd>
                  </div>
                ))}
              </dl>
            </CardContent>
          </Card>
          <Card className="marketing-surface justify-end bg-card ring-1 ring-border lg:col-span-4">
            <LandingCardOrbit look="bands" className="min-h-40 flex-1" />
            <CardHeader className="gap-3 sm:[--card-spacing:--spacing(8)]">
              <p className="text-sm text-muted-foreground">Базовая стоимость</p>
              <CardTitle className="text-3xl tracking-tight sm:text-4xl">{service.priceLabel}</CardTitle>
              <CardDescription className="text-base leading-relaxed">
                Состав проекта и смету согласуем до начала разработки.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </Section>

      <WhyPulsarWeb
        requestHref={requestHref}
        requestLabel="Заказать лендинг"
        launchedTitle="Запустили лендинг"
        className="pt-0 md:pt-0"
      />
    </>
  )
}
