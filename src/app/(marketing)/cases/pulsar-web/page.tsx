import { Bell, ChartNoAxesCombined, Files, LayoutGrid, Palette, Search } from "lucide-react"
import { CaseStudyPage } from "@/components/shared/case-study-page"
import { pulsarWeb } from "@/config/projects"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata(
  "Кейс разработки сайта студии",
  "Кейс PulsarWeb: разработка собственного сайта студии с каталогом услуг, портфолио и пошаговой формой заявки.",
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
          title: "16 страниц",
          description: "Главная, каталог и 5 страниц услуг, каталог и 2 кейса, страницы о студии и контактов, форма заявки и 3 правовых документа.",
          icon: Files,
        },
        {
          title: "Дизайн-система",
          description: "Общие компоненты и адаптивная сетка для страниц студии.",
          icon: LayoutGrid,
        },
        {
          title: "Визуальный стиль",
          description: "Тёмная палитра, синий акцент и шрифт Inter.",
          icon: Palette,
          palette: [
            { label: "Фон", color: "var(--background)" },
            { label: "Карточки", color: "var(--card)" },
            { label: "Текст", color: "var(--foreground)" },
            { label: "Акцент", color: "var(--primary)" },
          ],
        },
        {
          title: "SEO, GEO и AEO",
          description: "Метаданные, карта сайта и структурированные данные.",
          icon: Search,
        },
        {
          title: "Веб-аналитика",
          description: "Яндекс Метрика с целями. UTM-метки сохраняются вместе с заявкой.",
          icon: ChartNoAxesCombined,
        },
        {
          title: "Уведомления",
          description: "После сохранения заявки студия получает уведомление в Telegram.",
          icon: Bell,
        },
      ],
      cta: {
        title: "Ваш сайт — следующий.",
        description: "Обсудим задачу, структуру и запуск сайта для вашего бизнеса.",
        href: `/start?service=other&source=${encodeURIComponent(pulsarWeb.href)}`,
      },
    }} />
  )
}
