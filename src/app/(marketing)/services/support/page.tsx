import { ServicePageTemplate } from "@/components/shared/service-page-template"
import { servicePageContent } from "@/config/service-page-content"
import { serviceCatalog } from "@/config/service-catalog"
import { pageMetadata } from "@/lib/seo"

const support = serviceCatalog.support

export const metadata = pageMetadata(
  "Техническое сопровождение сайтов и веб-проектов",
  `Сопровождение ${support.priceLabel} за проект. Мониторинг, резервные копии, обновления и помощь при технических сбоях.`,
  "/services/support"
)

export default function SupportPage() {
  return <ServicePageTemplate serviceId="support" content={servicePageContent.support} />
}
