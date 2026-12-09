import type { MetadataRoute } from "next"
import { getServerEnv } from "@/lib/env/server"

const publicPaths = { allow: "/", disallow: ["/api/"] }

export default function robots(): MetadataRoute.Robots {
  // Crawlers must be able to read the demo's noindex meta and X-Robots-Tag.
  if (process.env.NEXT_PUBLIC_DEMO_MODE === "true") {
    return { rules: { userAgent: "*", ...publicPaths } }
  }
  return {
    // Legal drafts remain crawlable so their page-level noindex is visible.
    rules: [
      { userAgent: "*", ...publicPaths },
      {
        userAgent: ["OAI-SearchBot", "YandexAdditional", "YandexAdditionalBot"],
        ...publicPaths,
      },
    ],
    sitemap: new URL("/sitemap.xml", getServerEnv().SITE_URL).href,
  }
}
