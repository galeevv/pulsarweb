import type { Metadata } from "next"
import { site } from "@/config/site"
import { getServerEnv } from "@/lib/env/server"

function socialMetadata(
  title: string,
  description: string,
  path: string
): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: {
      title,
      description,
      url: path,
      type: "website",
      locale: site.locale,
      siteName: site.name,
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: `${site.name} — ${site.seoTitle}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [
        { url: "/opengraph-image", alt: `${site.name} — ${site.seoTitle}` },
      ],
    },
  }
}

export function pageMetadata(
  title: string,
  description: string,
  path: string,
  { index = true }: { index?: boolean } = {}
): Metadata {
  const isDemo = process.env.NEXT_PUBLIC_DEMO_MODE === "true"
  return {
    title,
    description,
    ...(isDemo || !index
      ? { robots: { index: false, follow: !isDemo } }
      : {}),
    alternates: { canonical: path },
    ...socialMetadata(`${title} — ${site.name}`, description, path),
  }
}

export function homeMetadata(): Metadata {
  const title = `${site.name} — ${site.seoTitle}`
  return {
    ...pageMetadata(site.seoTitle, site.description, "/"),
    title: { absolute: title },
    ...socialMetadata(title, site.description, "/"),
  }
}

export function rootMetadata(): Metadata {
  return {
    ...homeMetadata(),
    metadataBase: new URL(getServerEnv().SITE_URL),
    title: {
      default: `${site.name} — ${site.seoTitle}`,
      template: `%s — ${site.name}`,
    },
    description: site.description,
    applicationName: site.name,
    alternates: { canonical: "/" },
    ...socialMetadata(`${site.name} — ${site.seoTitle}`, site.description, "/"),
  }
}

export function websiteJsonLd(): string {
  const url = getServerEnv().SITE_URL
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url,
    description: site.description,
    inLanguage: site.language,
    publisher: { "@id": new URL("/#organization", url).href },
  }).replace(/</g, "\\u003c")
}

export function organizationJsonLd(): string {
  const url = getServerEnv().SITE_URL
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": new URL("/#organization", url).href,
    name: site.name,
    url,
    description: site.description,
    areaServed: { "@type": "Country", name: site.areaServed },
    sameAs: [site.telegramChannelUrl],
  }).replace(/</g, "\\u003c")
}
