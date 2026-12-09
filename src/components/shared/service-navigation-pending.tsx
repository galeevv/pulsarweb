"use client"

import { useLinkStatus } from "next/link"
import { useEffect, useState } from "react"
import { createPortal } from "react-dom"
import { ServicePageLoading } from "@/components/shared/service-page-loading"

function DelayedServiceLoading() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const timeout = window.setTimeout(() => setVisible(true), 350)
    return () => window.clearTimeout(timeout)
  }, [])

  if (!visible) return null

  return createPortal(
    <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden bg-background pt-24">
      <ServicePageLoading />
    </div>,
    document.body
  )
}

export function ServiceNavigationPending() {
  const { pending } = useLinkStatus()
  return pending ? <DelayedServiceLoading /> : null
}
