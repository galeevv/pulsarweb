import { ServicePageTemplate } from "@/components/shared/service-page-template"
import { servicePageContent } from "@/config/service-page-content"
import { serviceCatalog } from "@/config/service-catalog"
import { pageMetadata } from "@/lib/seo"

const support = serviceCatalog.support

export const metadata = pageMetadata(
  support.shortTitle,
  support.description,
  "/services/support"
)

export default function SupportPage() {
  return <ServicePageTemplate serviceId="support" content={servicePageContent.support} />
}
