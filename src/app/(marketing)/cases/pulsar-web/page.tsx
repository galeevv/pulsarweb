import { Bell, ClipboardList, Database, FolderOpen, Layers, LayoutGrid } from "lucide-react"
import { CaseStudyPage } from "@/components/shared/case-study-page"
import { pulsarWeb } from "@/config/projects"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata(
  pulsarWeb.title,
  "Сайт студии PulsarWeb: услуги, портфолио и пошаговая заявка на проект.",
  pulsarWeb.href
)

const screens = [
  {
    name: "Главная",
    caption: "Знакомство со студией: услуги, подход к работе и избранные кейсы.",
    image: {
      src: "/images/projects/pulsar-web/screens/home.webp",
      alt: "Главная страница PulsarWeb",
    },
  },
  {
    name: "Каталог услуг",
    caption: "Все направления разработки и сопровождения в одном месте.",
    image: {
      src: "/images/projects/pulsar-web/screens/services.webp",
      alt: "Каталог услуг PulsarWeb",
    },
  },
  {
    name: "Страница услуг",
    caption: "Типовая страница с описанием направления, составом работ и переходом к заявке.",
    image: {
      src: "/images/projects/pulsar-web/screens/landing-pages.webp",
      alt: "Страница услуги «Лендинги под рекламу»",
    },
  },
  {
    name: "Каталог кейсов",
    caption: "Каталог кейсов студии.",
    image: {
      src: "/images/projects/pulsar-web/screens/projects.webp",
      alt: "Каталог кейсов PulsarWeb",
    },
  },
  {
    name: "Страница кейса",
    caption: "Типовая страница кейса с описанием задачи, интерфейсом и технологиями.",
    image: {
      src: "/images/projects/pulsar-web/screens/pulsar-vpn.webp",
      alt: "Страница кейса PULSAR VPN",
    },
  },
  {
    name: "О студии",
    caption: "Подход к работе, технологии и сервисы студии.",
    image: {
      src: "/images/projects/pulsar-web/screens/about.webp",
      alt: "Страница о студии PulsarWeb",
    },
  },
  {
    name: "Контакты",
    caption: "Быстрый переход в Telegram или к заявке на проект.",
    image: {
      src: "/images/projects/pulsar-web/screens/contacts.webp",
      alt: "Страница контактов PulsarWeb",
    },
  },
  {
    name: "Заявка на проект",
    caption: "Вход в пошаговую форму для нового проекта или сопровождения.",
    image: {
      src: "/images/projects/pulsar-web/screens/start.webp",
      alt: "Форма заявки на проект",
    },
  },
  {
    name: "Правовая информация",
    caption: "Политика обработки персональных данных, согласие на их обработку и политика использования cookie.",
    image: {
      src: "/images/projects/pulsar-web/screens/legal.webp",
      alt: "Правовые документы PulsarWeb",
    },
  },
]

export default function PulsarWebProjectPage() {
  return (
    <CaseStudyPage study={{
      title: pulsarWeb.title,
      description: pulsarWeb.description,
      badges: ["Сайт студии", ...pulsarWeb.badges],
      cover: pulsarWeb.cover,
      productLink: { href: "/", label: "Открыть сайт" },
      challenge: {
        lead: "Запустить сайт студии, который помогает выбрать услугу и оставить заявку.",
        detail: "Клиент знакомится с кейсами и условиями работы, а студия получает описание задачи и контакт для ответа.",
      },
      screens,
      features: [
        {
          title: "Дизайн-система",
          description: "Единая типографика, компоненты и адаптивные макеты для всех страниц.",
          icon: LayoutGrid,
        },
        {
          title: "Каталог услуг",
          description: "Страницы направлений с составом работ и переходом к заявке.",
          icon: Layers,
        },
        {
          title: "Портфолио",
          description: "Каталог кейсов с задачами, экранами и результатами проектов.",
          icon: FolderOpen,
        },
        {
          title: "Пошаговая заявка",
          description: "Выбор направления, описание задачи и контакт для связи.",
          icon: ClipboardList,
        },
        {
          title: "Обработка заявок",
          description: "Заявки сохраняются в базе вместе с источником обращения и UTM-метками, если они доступны.",
          icon: Database,
        },
        {
          title: "Уведомления",
          description: "После сохранения заявки студия получает уведомление в Telegram.",
          icon: Bell,
        },
      ],
      technologies: [
        { title: "Frontend", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "shadcn/ui", "Base UI"] },
        { title: "Backend", items: ["Node.js", "Route Handlers", "Prisma", "SQLite", "Zod"] },
        { title: "Интеграции", items: ["Telegram Bot API"] },
        { title: "Графика", items: ["Three.js", "React Three Fiber"] },
      ],
      cta: {
        title: "Ваш сайт — следующий.",
        description: "Обсудим задачу, структуру и запуск сайта для вашего бизнеса.",
        href: `/start?service=other&source=${encodeURIComponent(pulsarWeb.href)}`,
      },
    }} />
  )
}
