import Image from "next/image"
import { CodeXml, Globe, LayoutTemplate, Plug, Search, Send, SlidersHorizontal, type LucideIcon } from "lucide-react"
import { Section } from "@/components/layout/section"
import { ButtonLink } from "@/components/shared/button-link"
import { HomeBadge } from "@/components/shared/home-badge"
import { HomeSectionReveal } from "@/components/shared/home-section-reveal"
import { HomeHeroSurface } from "@/components/shared/home-hero-surface"
import { MarketingHero } from "@/components/shared/marketing-hero"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { serviceCatalog } from "@/config/service-catalog"
import { projectRequestHref } from "@/modules/leads/domain/request-config"

const service = serviceCatalog["landing-pages"]
const requestHref = projectRequestHref("landing-pages")

const showcases: readonly {
  id: string
  title: string
  description: string
  reverse?: boolean
  visual: { title: string; description: string; src: string }
  items: readonly { title: string; description: string; icon: LucideIcon; wide?: boolean }[]
}[] = [
  {
    id: "landing-turnkey",
    title: "Лендинг полностью под ключ",
    description: "Берём на себя весь проект: от структуры и дизайна до аналитики, инфраструктуры и запуска.",
    visual: {
      title: "Структура и дизайн",
      description: "Продумываем оффер, сценарий страницы и интерфейс под конкретную аудиторию.",
      src: "/images/services/approach/structure.webp",
    },
    items: [
      { title: "Разработка", description: "Адаптивная вёрстка, быстрая загрузка и технологии под задачу.", icon: CodeXml, wide: true },
      { title: "Интеграции", description: "Формы заявок, Telegram, email, CRM и другие нужные сервисы.", icon: Plug },
      { title: "Запуск", description: "Подключаем домен, настраиваем HTTPS и сервер, публикуем сайт.", icon: Globe },
    ],
  },
  {
    id: "landing-ready",
    title: "После запуска всё уже настроено",
    description: "Лендинг готов принимать трафик и заявки. Настройку сервера, форм и аналитики берём на себя.",
    reverse: true,
    visual: {
      title: "Современный стек",
      description: "Next.js, React и TypeScript для быстрой и поддерживаемой страницы.",
      src: "/images/services/approach/speed.webp",
    },
    items: [
      { title: "Telegram", description: "Получайте заявки и важные события прямо в Telegram.", icon: Send },
      { title: "Панель управления", description: "Добавляем управление контентом или данными, когда это нужно проекту.", icon: SlidersHorizontal },
      { title: "Техническое SEO", description: "Настраиваем метаданные, sitemap, robots.txt и семантику страниц.", icon: Search },
      { title: "Яндекс Метрика", description: "Подключаем счётчик и цели, чтобы отслеживать заявки и рекламный трафик.", icon: LayoutTemplate },
    ],
  },
]

const costFactors = [
  { title: "Проектирование и дизайн", description: "Структура, оффер, прототип, интерфейс и адаптивные версии." },
  { title: "Разработка", description: "Вёрстка, формы, серверная часть и логика, нужная проекту." },
  { title: "Интеграции", description: "Telegram, CRM, email и подключение внешних API." },
  { title: "Аналитика", description: "Яндекс Метрика, цели, UTM и подготовка к рекламному трафику." },
  { title: "Инфраструктура и запуск", description: "Домен, сервер, HTTPS, публикация и настройка рабочего окружения." },
  { title: "Дополнительная функциональность", description: "Панель управления, нестандартные интеграции и расширенная бизнес-логика." },
]

const supportServices = ["VPS", "Мониторинг", "Резервные копии", "Обновления", "Поддержка"]

export function LandingService() {
  return (
    <>
      <MarketingHero labelledBy="service-title">
        <div className="grid w-full items-center justify-items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="flex w-full min-w-0 flex-col items-center gap-5 lg:items-start lg:text-left">
            <HomeBadge>Разработка под ключ</HomeBadge>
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
            <Image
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

      {showcases.map(({ id, title, description, visual, items, reverse }) => (
        <Section key={id} aria-labelledby={id}>
          <div className="mb-12 flex flex-col gap-5 md:mb-16">
            <h2 id={id} aria-label={title} className="home-section-title max-w-4xl text-balance">
              <HomeSectionReveal text={title} />
            </h2>
            <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">{description}</p>
          </div>
          <div className="grid gap-6 lg:grid-cols-12">
            <Card className={cn(
              "marketing-surface flex min-h-0 flex-col gap-0 bg-muted pb-0 ring-0 lg:col-span-6 lg:row-start-1",
              reverse ? "lg:col-start-7" : "lg:col-start-1"
            )}>
              <CardHeader className="gap-3 sm:[--card-spacing:--spacing(8)]">
                <CardTitle><h3 className="text-2xl tracking-tight sm:text-3xl">{visual.title}</h3></CardTitle>
                <CardDescription className="max-w-md text-base leading-relaxed">{visual.description}</CardDescription>
              </CardHeader>
              <div aria-hidden="true" className="relative mt-5 aspect-video min-h-48 flex-1 overflow-hidden bg-[radial-gradient(ellipse_at_bottom,color-mix(in_oklab,var(--primary)_18%,transparent),transparent_72%)] lg:min-h-64">
                <Image
                  src={visual.src}
                  alt=""
                  fill
                  sizes="(max-width: 1023px) 100vw, (max-width: 1399px) 50vw, 656px"
                  className="object-contain px-7 py-5 sm:px-12"
                />
              </div>
            </Card>
            <ul className={cn(
              "grid gap-6 sm:grid-cols-2 lg:col-span-6 lg:row-start-1",
              reverse ? "lg:col-start-1" : "lg:col-start-7"
            )}>
              {items.map(({ title: itemTitle, description: itemDescription, icon: Icon, wide }) => (
                <li key={itemTitle} className={cn("min-w-0", wide && "sm:col-span-2")}>
                  <Card className="marketing-surface h-full bg-card ring-1 ring-border">
                    <CardHeader className="gap-3">
                      <div className="mb-2 grid size-10 place-items-center rounded-xl bg-background text-foreground">
                        <Icon className="size-5" aria-hidden="true" />
                      </div>
                      <CardTitle><h3 className="text-xl tracking-tight">{itemTitle}</h3></CardTitle>
                      <CardDescription className="max-w-md text-base leading-relaxed">{itemDescription}</CardDescription>
                    </CardHeader>
                  </Card>
                </li>
              ))}
            </ul>
          </div>
        </Section>
      ))}

      <Section aria-labelledby="landing-price">
        <h2 id="landing-price" aria-label="Из чего складывается стоимость" className="home-section-title mb-12 md:mb-16">
          <HomeSectionReveal text="Из чего складывается стоимость" />
        </h2>
        <div className="grid gap-6 lg:grid-cols-12">
          <Card className="marketing-surface justify-end bg-linear-to-br from-primary/20 via-card to-card ring-1 ring-border lg:col-span-4">
            <CardHeader className="gap-3 sm:[--card-spacing:--spacing(8)]">
              <p className="text-sm text-muted-foreground">Базовая стоимость</p>
              <CardTitle className="text-3xl tracking-tight sm:text-4xl">{service.priceLabel}</CardTitle>
              <CardDescription className="text-base leading-relaxed">
                Состав проекта и смету согласуем до начала разработки.
              </CardDescription>
            </CardHeader>
          </Card>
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
        </div>
      </Section>

      <Section aria-labelledby="landing-support" className="pt-0 md:pt-0">
        <h2 id="landing-support" aria-label="После запуска" className="home-section-title mb-12 md:mb-16">
          <HomeSectionReveal text="После запуска" />
        </h2>
        <div className="grid gap-6 lg:grid-cols-12">
          <Card className="marketing-surface bg-foreground text-background ring-0 lg:col-span-5">
            <CardHeader className="gap-3 sm:[--card-spacing:--spacing(8)]">
              <CardTitle><h3 className="text-3xl tracking-tight sm:text-4xl">2 месяца поддержки включены</h3></CardTitle>
              <CardDescription className="text-base leading-relaxed text-background/75">
                Контролируем работу лендинга, отвечаем на технические вопросы и исправляем ошибки.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="marketing-surface bg-card ring-1 ring-border lg:col-span-7">
            <CardHeader className="gap-3 sm:[--card-spacing:--spacing(8)]">
              <CardTitle><h3 className="text-2xl tracking-tight">Постоянное сопровождение</h3></CardTitle>
              <CardDescription className="text-base leading-relaxed">
                После включённого периода можно передать техническое обслуживание PulsarWeb.
              </CardDescription>
            </CardHeader>
            <CardContent className="sm:[--card-spacing:--spacing(8)]">
              <ul aria-label="Что входит в постоянное сопровождение" className="flex flex-wrap gap-2">
                {supportServices.map((item) => <li key={item}><HomeBadge>{item}</HomeBadge></li>)}
              </ul>
            </CardContent>
          </Card>
        </div>
      </Section>

      <Section aria-labelledby="service-cta" className="pt-0 md:pt-0">
        <div className="marketing-surface overflow-hidden bg-card">
          <HomeHeroSurface>
            <div className="flex flex-col items-start gap-5 bg-linear-to-r from-card via-card/90 to-transparent px-6 py-10 sm:p-12">
              <h2 id="service-cta" className="text-3xl font-medium tracking-tight sm:text-4xl">Обсудим ваш лендинг</h2>
              <p className="max-w-lg text-muted-foreground">
                Расскажите, что вы хотите рекламировать. Обсудим структуру, сроки и стоимость.
              </p>
              <ButtonLink href={requestHref} className="w-full sm:w-auto">{service.cta}</ButtonLink>
            </div>
          </HomeHeroSurface>
        </div>
      </Section>
    </>
  )
}
