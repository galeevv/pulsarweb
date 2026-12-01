import { CreditCard, LayoutDashboard, Send, Server, Shield, SlidersHorizontal } from "lucide-react"
import { CaseStudyPage } from "@/components/shared/case-study-page"
import { pulsarCloud } from "@/config/projects"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata(
  pulsarCloud.name,
  "VPN-сервис с личным кабинетом, управлением подпиской, устройствами и поддержкой.",
  pulsarCloud.href
)

const screens = [
  {
    name: "Вход в аккаунт",
    caption: "Авторизация через Telegram или email с подтверждением кода — без отдельного пароля.",
    image: { src: "/images/projects/pulsar-vpn/auth.webp", alt: "Экраны входа и подтверждения кода" },
  },
  {
    name: "Главная и покупка подписки",
    caption: "Статус доступа и оформление подписки: срок, устройства и Plus на одном экране.",
    image: { src: "/images/projects/pulsar-vpn/home-and-buy.webp", alt: "Главный экран кабинета и панель покупки подписки" },
  },
  {
    name: "Подписка и устройства",
    caption: "Ссылка подключения, инструкция и управление доступными местами.",
    image: { src: "/images/projects/pulsar-vpn/sub.webp", alt: "Управление подпиской и подключёнными устройствами" },
  },
  {
    name: "Реферальная программа",
    caption: "Приглашения, персональная ссылка и бонусные дни в одном месте.",
    image: { src: "/images/projects/pulsar-vpn/ref.webp", alt: "Экран с реферальной ссылкой и бонусами" },
  },
  {
    name: "Профиль, поддержка и юридическая информация",
    caption: "Способы входа и настройки аккаунта, переписка с командой, соглашение, оферта и политика конфиденциальности.",
    image: { src: "/images/projects/pulsar-vpn/profile-support-legal.webp", alt: "Экраны профиля, чата с поддержкой и юридических документов" },
  },
  {
    name: "Telegram-бот",
    caption: "Вход, продление подписки и управление устройствами прямо в Telegram.",
    image: { src: "/images/projects/pulsar-vpn/telegram.webp", alt: "Чат с ботом PulsarVPN в Telegram" },
  },
]

export default function PulsarVpnPage() {
  return (
    <CaseStudyPage study={{
      title: "PULSAR VPN",
      description: pulsarCloud.description,
      badges: pulsarCloud.badges,
      cover: pulsarCloud.cover,
      productLink: { href: "https://pulsar-cloud.space", label: "pulsar-cloud.space", newTab: true },
      challenge: {
        lead: "Создать VPN-сервис, которым можно пользоваться без участия администратора.",
        detail: "Пользователь сам регистрируется, оплачивает подписку, подключает устройства и управляет доступом.",
      },
      screens,
      features: [
        {
          title: "Личный кабинет",
          description: "Вход через email и Telegram, управление подпиской, устройствами и поддержкой.",
          icon: LayoutDashboard,
        },
        {
          title: "Платежи",
          description: "Оплата и продление подписки с автоматической проверкой платежей.",
          icon: CreditCard,
        },
        {
          title: "VPN-инфраструктура",
          description: "Управление VPN-доступом и устройствами через Remnawave.",
          icon: Shield,
        },
        {
          title: "Telegram",
          description: "Вход, продление подписки и управление устройствами через бота.",
          icon: Send,
        },
        {
          title: "Администрирование",
          description: "Пользователи, тарифы, платежи и поддержка в одной панели.",
          icon: SlidersHorizontal,
        },
        {
          title: "Production",
          description: "Развёртывание, мониторинг и резервное копирование.",
          icon: Server,
        },
      ],
      technologies: [
        {
          title: "Frontend",
          items: ["Next.js 16.2.6", "React 19.2.4", "TypeScript", "Tailwind CSS 4", "shadcn base-luma", "Base UI"],
        },
        {
          title: "Backend",
          items: ["Node.js", "Route Handlers", "Server Actions", "Worker", "Prisma 7.8", "SQLite", "better-sqlite3", "Zod"],
        },
        {
          title: "Интеграции",
          items: ["Resend", "Telegram Bot API", "Plata", "Remnawave", "VPN-клиенты"],
        },
        {
          title: "Инфраструктура",
          items: ["Linux", "systemd", "Nginx", "Shell-скрипты", "Docker"],
        },
      ],
      cta: {
        title: "Ваш продукт — следующий.",
        description: "Обсудим интерфейс, логику и запуск вашего сервиса.",
        href: `/start?service=other&source=${encodeURIComponent(pulsarCloud.href)}`,
      },
    }} />
  )
}
