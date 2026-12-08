"use client"

import { usePathname } from "next/navigation"
import type { ReactNode } from "react"
import { primaryServiceIds } from "@/config/service-catalog"

const servicePages = new Set([...primaryServiceIds, "support"].map((id) => `/services/${id}`))

export function FooterVisibility({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  return pathname === "/" || servicePages.has(pathname) ? children : null
}
