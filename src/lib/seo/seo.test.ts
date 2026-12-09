import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { homeMetadata, organizationJsonLd, pageMetadata, rootMetadata, websiteJsonLd } from "./index"
import { publishedProjects } from "@/config/projects"
import { serviceSeo } from "@/config/service-seo"
import { primaryServiceIds, serviceCatalog, telegramMiniAppPrice } from "@/config/service-catalog"
import sitemap from "@/app/sitemap"
import robots from "@/app/robots"

vi.mock("@/lib/env/server", () => ({
  getServerEnv: () => ({ SITE_URL: "https://studio.example" }),
}))

describe("SEO foundation", () => {
  beforeEach(() => vi.stubEnv("NEXT_PUBLIC_DEMO_MODE", "false"))
  afterEach(() => vi.unstubAllEnvs())

  it("keeps homepage search and social titles aligned", () => {
    const metadata = homeMetadata()
    expect(metadata.title).toEqual({ absolute: "PulsarWeb — Разработка сайтов на заказ" })
    expect(metadata.openGraph?.title).toBe("PulsarWeb — Разработка сайтов на заказ")
    expect(metadata.twitter?.title).toEqual(metadata.openGraph?.title)
    expect(metadata.alternates?.canonical).toBe("/")
    expect(metadata.robots).toBeUndefined()
  })

  it("lets crawlers read demo noindex without advertising indexable URLs", () => {
    vi.stubEnv("NEXT_PUBLIC_DEMO_MODE", "true")
    expect(rootMetadata().robots).toEqual({ index: false, follow: false })
    expect(pageMetadata("Test", "Test page", "/cases").robots).toEqual({ index: false, follow: false })
    expect(pageMetadata("Test", "Test page", "/start", { index: false }).robots).toEqual({ index: false, follow: false })
    expect(sitemap()).toEqual([])
    expect(robots()).toEqual({ rules: { userAgent: "*", allow: "/", disallow: ["/api/"] } })
  })

  it("includes every published case and keeps service prices in sync", () => {
    const urls = sitemap().map(({ url }) => new URL(url).pathname)
    for (const project of publishedProjects) expect(urls).toContain(project.href)
    expect(urls).toContain("/cases")
    expect(urls.some((url) => url === "/projects" || url.startsWith("/projects/"))).toBe(false)
    for (const slug of primaryServiceIds) {
      expect(serviceSeo(slug).description).toContain(serviceCatalog[slug].priceLabel)
    }
    expect(serviceSeo("telegram").description).toContain(telegramMiniAppPrice)
    expect(new Set(primaryServiceIds.map((slug) => serviceSeo(slug).title)).size).toBe(primaryServiceIds.length)
  })

  it("keeps child canonicals and social metadata specific to the page", () => {
    const metadata = pageMetadata(
      "Контакты",
      "Обсудим вашу задачу.",
      "/contacts"
    )
    expect(metadata.alternates?.canonical).toBe("/contacts")
    expect(metadata.openGraph).toMatchObject({
      url: "/contacts",
      title: "Контакты — PulsarWeb",
    })
    expect(metadata.twitter).toMatchObject({
      title: "Контакты — PulsarWeb",
      description: "Обсудим вашу задачу.",
    })
    expect(rootMetadata().metadataBase?.toString()).toBe(
      "https://studio.example/"
    )
  })

  it("lists unique same-origin pages and excludes APIs and unpublished content", () => {
    const urls = sitemap().map(({ url }) => new URL(url))
    expect(new Set(urls.map((url) => url.href)).size).toBe(urls.length)
    expect(urls.every((url) => url.origin === "https://studio.example")).toBe(
      true
    )
    expect(urls.some((url) => /^\/(api|legal)\//.test(url.pathname))).toBe(
      false
    )
    expect(urls.some((url) => url.pathname === "/services/ecommerce")).toBe(
      true
    )
    for (const slug of [
      "websites",
      "web-systems",
      "desktop",
      "infrastructure",
      "other",
    ])
      expect(urls.some((url) => url.pathname === `/services/${slug}`)).toBe(
        false
      )
    for (const slug of ["landing-pages", "corporate-websites", "telegram", "support"])
      expect(urls.some((url) => url.pathname === `/services/${slug}`)).toBe(
        true
      )
    expect(urls.some((url) => url.pathname === "/cases/pulsar-vpn")).toBe(
      true
    )
    expect(urls.some((url) => url.pathname === "/start")).toBe(false)
    expect(pageMetadata("Test", "Test page", "/start", { index: false }).robots).toEqual({ index: false, follow: true })
    expect(robots().rules).toEqual([
      { userAgent: "*", allow: "/", disallow: ["/api/"] },
      {
        userAgent: ["OAI-SearchBot", "YandexAdditional", "YandexAdditionalBot"],
        allow: "/",
        disallow: ["/api/"],
      },
    ])
  })

  it("publishes website identity without fictional organization details", () => {
    expect(JSON.parse(websiteJsonLd())).toMatchObject({
      "@type": "WebSite",
      url: "https://studio.example",
      inLanguage: "ru",
      publisher: { "@id": "https://studio.example/#organization" },
    })
    expect(JSON.parse(organizationJsonLd())).toMatchObject({
      "@type": "Organization",
      "@id": "https://studio.example/#organization",
      name: "PulsarWeb",
      areaServed: { "@type": "Country", name: "Россия" },
    })
    expect(organizationJsonLd()).not.toContain("legalName")
    expect(organizationJsonLd()).not.toContain("taxID")
  })
})
