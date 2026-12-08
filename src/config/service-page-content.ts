import { BookOpen, Building2, ChartNoAxesCombined, CodeXml, CreditCard, FlaskConical, Globe, LayoutTemplate, Megaphone, MessageCircle, Package, PanelsTopLeft, Rocket, Search, Send, Server, ShieldCheck, ShoppingCart, Tag, Target, Wrench, type LucideIcon } from "lucide-react"
import { serviceCatalog, type primaryServiceIds } from "@/config/service-catalog"

export type ServiceFeature = {
  title: string
  description: string
  icon: LucideIcon
  visual?: { look: "gyroscope" | "armillary"; fallback: string }
}

export type DetailService = (typeof primaryServiceIds)[number] | "support"

export type ServicePageContent = {
  image: { src: string; alt: string }
  duration: string
  requestLabel: string
  launchedTitle: string
  useCases: readonly ServiceFeature[]
  deliverables: readonly ServiceFeature[]
  basePriceItems: readonly { title: string; description: string }[]
  stages: readonly [
    Stage,
    Stage,
    Stage,
    Stage,
  ]
  badge?: string
  ongoingSupport?: { title: string; description: string }
}

type Stage = readonly [title: string, description: string, status?: string]

const deliverables: ServiceFeature[] = [
  {
    title: "Структура и оффер",
    description: "Продумаем логику страницы и подачу предложения.",
    icon: PanelsTopLeft,
    visual: { look: "gyroscope", fallback: "/images/services/approach/structure.webp" },
  },
  { title: "Дизайн", description: "Сделаем индивидуальный адаптивный интерфейс.", icon: LayoutTemplate },
  { title: "Разработка", description: "Реализуем быстрый и стабильный сайт.", icon: CodeXml },
  { title: "Аналитика", description: "Настроим Яндекс Метрику, цели и UTM.", icon: ChartNoAxesCombined },
  { title: "Запуск", description: "Домен, HTTPS, сервер и production.", icon: Globe },
]

const useCases: ServiceFeature[] = [
  {
    title: "Запустить рекламу",
    description: "Отдельная посадочная страница под рекламную кампанию.",
    icon: Megaphone,
    visual: { look: "armillary", fallback: "/images/services/covers/landing.webp" },
  },
  { title: "Продвинуть услугу", description: "Сфокусировать внимание на одном предложении и привести к заявке.", icon: Target },
  { title: "Запустить новый продукт", description: "Представить новое направление, тариф или предложение.", icon: Rocket },
  { title: "Проверить спрос", description: "Протестировать гипотезу до разработки большого сайта или сервиса.", icon: FlaskConical },
  { title: "Провести акцию", description: "Временная страница под спецпредложение или запуск.", icon: Tag },
]

const basePriceItems = [
  { title: "Структура и дизайн", description: "Прототип, интерфейс и адаптивная версия." },
  { title: "Разработка", description: "Адаптивная вёрстка, формы и сервер." },
  { title: "Аналитика", description: "Яндекс Метрика, цели и UTM." },
  { title: "Интеграции", description: "Telegram или email для получения заявок." },
  { title: "Запуск", description: "Домен, HTTPS, deployment и production-настройка." },
  { title: "2 месяца поддержки", description: "Техническая помощь после публикации." },
]


function cards(items: readonly [LucideIcon, string, string][], visual: NonNullable<ServiceFeature["visual"]>): ServiceFeature[] {
  return items.map(([icon, title, description], index) => ({
    icon, title, description, visual: index === 0 ? visual : undefined,
  }))
}

function project(service: Exclude<DetailService, "landing-pages" | "support">) {
  const item = serviceCatalog[service]
  return {
    image: {
      src: `/images/services/covers/${item.image.split("-")[0]}.webp`,
      alt: `Концепт проекта: ${item.shortTitle}`,
    },
    duration: "Срок согласуем по задаче",
    requestLabel: item.cta,
  }
}

const developmentSupport = { title: "2 месяца поддержки", description: "Техническая помощь после публикации." }

export const servicePageContent = {
  "landing-pages": {
    image: { src: "/images/services/covers/landing.webp", alt: "Пример лендинга на ноутбуке" },
    duration: "от 7 рабочих дней",
    requestLabel: "Заказать лендинг",
    launchedTitle: "Запустили лендинг",
    useCases,
    deliverables,
    basePriceItems,
    stages: [
      ["Задача", "Цель и аудитория", "Задача согласована"],
      ["Дизайн", "Структура и макет", "Макет готов"],
      ["Разработка", "Вёрстка и формы", "Лендинг собран"],
      ["Запуск", "Домен и аналитика", "Сайт опубликован"],
    ],
  },
  "corporate-websites": {
    ...project("corporate-websites"),
    launchedTitle: "Запустили сайт",
    useCases: cards([
      [Building2, "Представить компанию", "Расскажите о команде, услугах и опыте на одном сайте."],
      [LayoutTemplate, "Собрать каталог услуг", "Дайте каждому направлению свою страницу и форму заявки."],
      [BookOpen, "Показать кейсы", "Помогите клиентам оценить ваш опыт на примерах работ."],
      [MessageCircle, "Получать обращения", "Дайте клиентам понятный путь от знакомства до заявки."],
      [Rocket, "Обновить сайт", "Перестройте навигацию и страницы под текущие задачи компании."],
    ], { look: "armillary", fallback: "/images/services/covers/corporate.webp" }),
    deliverables: cards([
      [PanelsTopLeft, "Структура сайта", "Продумываем разделы, навигацию и путь к заявке."],
      [LayoutTemplate, "Дизайн", "Создаём адаптивные шаблоны для всех типов страниц."],
      [CodeXml, "Разработка", "Собираем страницы и формы обращений."],
      [Search, "Подготовка к поиску", "Настраиваем метаданные и карту сайта."],
      [Globe, "Запуск", "Проверяем формы, подключаем домен и публикуем сайт."],
    ], { look: "gyroscope", fallback: "/images/services/approach/corporate-growth.webp" }),
    basePriceItems: [
      { title: "Структура и дизайн", description: "Разделы, навигация и адаптивные макеты." },
      { title: "Разработка", description: "Страницы услуг, кейсы, контакты и формы." },
      { title: "Интеграции", description: "Доставка заявок в согласованные каналы." },
      { title: "Запуск", description: "Подготовка к поиску, проверка и публикация." },
      developmentSupport,
    ],
    stages: [["Задача", "Аудитория и разделы"], ["Дизайн", "Навигация и макеты"], ["Разработка", "Страницы и формы"], ["Запуск", "Проверка и публикация"]],
  },
  ecommerce: {
    ...project("ecommerce"),
    launchedTitle: "Запустили магазин",
    useCases: cards([
      [ShoppingCart, "Открыть интернет-магазин", "Запустите собственную витрину с корзиной, оплатой и заказами."],
      [Package, "Вывести ассортимент онлайн", "Соберите товары по категориям и добавьте поиск и фильтры."],
      [CreditCard, "Принимать оплату на сайте", "Дайте покупателям возможность оформить и оплатить заказ онлайн."],
      [MessageCircle, "Упростить работу с заказами", "Соберите статусы и уведомления в одном процессе."],
      [Rocket, "Обновить магазин", "Упростите покупку на телефоне и работу команды с заказами."],
    ], { look: "armillary", fallback: "/images/services/covers/ecommerce.webp" }),
    deliverables: cards([
      [Package, "Каталог товаров", "Проектируем категории, карточки, поиск и фильтры."],
      [LayoutTemplate, "Дизайн витрины", "Адаптируем каталог и покупку под телефон и компьютер."],
      [ShoppingCart, "Корзина и оплата", "Собираем оформление заказа и подключаем платёжный сервис."],
      [Tag, "Управление заказами", "Настраиваем статусы и согласованные уведомления."],
      [Globe, "Запуск", "Проверяем путь от выбора товара до обработки заказа."],
    ], { look: "gyroscope", fallback: "/images/services/approach/shop-checkout.webp" }),
    basePriceItems: [
      { title: "Структура и дизайн", description: "Каталог, карточки товаров и адаптивный интерфейс." },
      { title: "Оформление заказа", description: "Корзина и подключение онлайн-оплаты." },
      { title: "Работа с заказами", description: "Статусы, управление и согласованные уведомления." },
      { title: "Запуск", description: "Проверка покупки и публикация магазина." },
      developmentSupport,
    ],
    stages: [["Задача", "Ассортимент и доставка"], ["Дизайн", "Каталог и путь покупки"], ["Разработка", "Корзина и оплата"], ["Запуск", "Проверка заказов"]],
  },
  telegram: {
    ...project("telegram"),
    launchedTitle: "Запустили проект в Telegram",
    useCases: cards([
      [Send, "Принимать заявки в Telegram", "Собирайте обращения через бота и отправляйте уведомления команде."],
      [Package, "Показать каталог", "Дайте клиентам возможность изучить предложения прямо в Mini App."],
      [MessageCircle, "Организовать запись", "Проведите клиента от выбора услуги до подтверждения записи."],
      [CreditCard, "Принимать заказы и оплату", "Настройте сценарий покупки под ваш продукт."],
      [Wrench, "Автоматизировать процессы", "Свяжите заявки и уведомления с системами, которые использует команда."],
    ], { look: "armillary", fallback: "/images/services/covers/telegram.webp" }),
    deliverables: cards([
      [MessageCircle, "Сценарии бота или Mini App", "Проектируем логику диалога или экраны приложения."],
      [LayoutTemplate, "Интерфейс", "Продумываем действия, навигацию и состояния."],
      [CodeXml, "Разработка", "Реализуем согласованные сценарии и обработку данных."],
      [Send, "Интеграции", "Подключаем уведомления, оплату или CRM по задаче."],
      [Rocket, "Запуск", "Проверяем сценарии, настраиваем размещение и передаём доступы."],
    ], { look: "gyroscope", fallback: "/images/services/approach/telegram-app.webp" }),
    basePriceItems: [
      { title: "Сценарий", description: "Проектирование диалога или экранов Mini App." },
      { title: "Разработка", description: "Согласованные функции и обработка данных." },
      { title: "Запуск", description: "Проверка сценариев, размещение и передача доступов." },
      developmentSupport,
    ],
    stages: [["Задача", "Цель и формат"], ["Дизайн", "Сценарий или экраны"], ["Разработка", "Логика и интеграции"], ["Запуск", "Проверка и доступы"]],
  },
  support: {
    image: { src: "/images/services/covers/support.webp", alt: "Сервер для технического сопровождения проекта" },
    duration: "Для одного проекта",
    badge: "Поддержка после запуска",
    requestLabel: serviceCatalog.support.cta,
    launchedTitle: "Проект работает",
    ongoingSupport: {
      title: "Подключим сопровождение",
      description: "В первую очередь сопровождаем проекты PulsarWeb. Для стороннего проекта сначала проверим его состояние и доступы, затем согласуем условия.",
    },
    useCases: cards([
      [Server, "Передать техническую эксплуатацию", "Возьмём на себя согласованные задачи по серверу, домену и обновлениям."],
      [Target, "Следить за доступностью", "Проверяем, что проект и ключевые сценарии работают."],
      [ShieldCheck, "Защитить данные", "Организуем резервное копирование и восстановление."],
      [Wrench, "Разобраться со сбоями", "Помогаем найти причину и восстановить работу проекта."],
      [CodeXml, "Обновлять проект", "Публикуем согласованные обновления и небольшие изменения."],
    ], { look: "armillary", fallback: "/images/services/covers/support.webp" }),
    deliverables: cards([
      [Search, "Проверка и подключение", "Уточняем состояние проекта, доступы и объём работ."],
      [Target, "Мониторинг", "Проверяем доступность и согласованные сценарии."],
      [ShieldCheck, "Резервные копии", "Настраиваем копирование и порядок восстановления."],
      [Wrench, "Обновления", "Поддерживаем проект и согласованные интеграции."],
      [MessageCircle, "Связь по сбоям", "Заранее согласуем канал связи и время реакции."],
    ], { look: "gyroscope", fallback: "/images/services/approach/support-monitor.webp" }),
    basePriceItems: [
      { title: "Инфраструктура", description: "Администрирование VPS, домена и SSL-сертификата." },
      { title: "Работоспособность", description: "Мониторинг, резервные копии и диагностика сбоев." },
      { title: "Плановые работы", description: "Обновления и доработки в согласованном объёме." },
      { title: "Условия", description: "Расходы на инфраструктуру и новые функции согласуем отдельно." },
    ],
    stages: [["Проверка", "Состояние и доступы"], ["Согласование", "Объём работ и связь"], ["Подключение", "Мониторинг и копии"], ["Поддержка", "Обновления и помощь"]],
  },
} satisfies Record<DetailService, ServicePageContent>
