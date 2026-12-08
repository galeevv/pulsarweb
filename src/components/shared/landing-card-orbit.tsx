"use client"

import dynamic from "next/dynamic"
import { Coins } from "lucide-react"
import { useCallback, useEffect, useRef, useState } from "react"
import { LoadingImage } from "@/components/shared/loading-image"
import { Spinner } from "@/components/ui/spinner"
import { cn } from "@/lib/utils"

const ChromeOrbit = dynamic(() => import("@/components/chrome-orbit"), { ssr: false })

const looks = {
  gyroscope: { rings: 4, spacing: 0.09, bandWidth: 0.085, bandThickness: 0.018 },
  armillary: { rings: 5, spacing: 0.06, bandWidth: 0.05, bandThickness: 0.014 },
  bands: { rings: 3, spacing: 0.12, bandWidth: 0.14, bandThickness: 0.025 },
}

const colors: [string, string] = ["#0071e3", "#a1c9ee"]

export function LandingCardOrbit({ look, fallback, className }: {
  look: keyof typeof looks
  fallback?: string
  className?: string
}) {
  const root = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(false)
  const [status, setStatus] = useState<"loading" | "ready" | "unavailable">("loading")
  const onReady = useCallback(() => setStatus("ready"), [])
  const onUnavailable = useCallback(() => setStatus("unavailable"), [])

  useEffect(() => {
    const node = root.current
    if (!node) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setNear(true)
      observer.disconnect()
    }, { rootMargin: "160px" })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={root} aria-hidden="true" className={cn("relative isolate overflow-hidden", className)}>
      {near && status !== "unavailable" && (
        <ChromeOrbit
          {...looks[look]}
          colors={colors}
          size={look === "bands" ? 0.78 : 0.86}
          tilt={look === "bands" ? 34 : 18}
          speed={0.55}
          lightDrift={0.45}
          intro={false}
          onReady={onReady}
          onUnavailable={onUnavailable}
          className="absolute inset-0 min-h-0"
        />
      )}
      {near && status === "loading" && (
        <div className="pointer-events-none absolute inset-0 grid place-items-center">
          <Spinner className="size-6 text-muted-foreground motion-reduce:animate-none" />
        </div>
      )}
      {status === "unavailable" && (fallback ? (
        <LoadingImage
          src={fallback}
          alt=""
          fill
          sizes="(max-width: 1023px) 100vw, 50vw"
          className="object-contain px-7 py-5 sm:px-12"
        />
      ) : (
        <div className="absolute inset-0 grid place-items-center text-primary/70">
          <Coins className="size-16 stroke-1" />
        </div>
      ))}
    </div>
  )
}
