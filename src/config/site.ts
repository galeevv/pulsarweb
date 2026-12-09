export const site = {
  name: "PulsarWeb",
  seoTitle: "Разработка сайтов на заказ",
  description:
    "Разрабатываем лендинги, корпоративные сайты, интернет-магазины и Telegram-решения для бизнеса в России. Дизайн, запуск и техническая поддержка.",
  tagline: "Разработка. Запуск. Сопровождение.",
  locale: "ru_RU",
  language: "ru",
  areaServed: "Россия",
  company: {
    legalName: null,
    taxId: null,
    address: null,
    email: null,
  } satisfies Record<string, string | null>,
  telegramChannelUrl: "https://t.me/pulsarweb_dev",
  optionalCookies: false,
} as const
