"use client"

import { LoadingImage } from "@/components/shared/loading-image"
import { lazy, Suspense } from "react"

const ConcaveCarousel = lazy(() => import("@/components/concave-carousel"))

type Slide = { src: string; alt: string; texture: string }

export function VpnHeroGallery({ slides }: { slides: Slide[] }) {
  const cover = slides[0]

  return (
    <div className="relative mx-auto h-[clamp(14rem,43svh,33rem)] w-full overflow-hidden">
      <Suspense
        fallback={
          <div className="relative mx-auto h-full max-w-xl">
            <LoadingImage
              src={cover.src}
              alt={cover.alt}
              fill
              sizes="(max-width: 640px) 100vw, 576px"
              className="object-contain"
            />
          </div>
        }
      >
        <ConcaveCarousel
          items={slides.map(({ texture, alt }) => ({ src: texture, alt }))}
          ariaLabel="Экраны кабинета PULSAR VPN. Стрелки переключают слайды, пробел приостанавливает движение"
          aspect={1.05}
          size={0.42}
          curvature={0.76}
          distance={3}
          gap={12}
          radius={12}
          reflection={0}
          dim={0.24}
          autoplay="drift"
          speed={0.13}
          inertia={0.4}
          pauseOnHover
          draggable
          snap
          wheel={false}
          captions={false}
          controls={false}
          dpr={1.25}
          className="min-h-0"
        />
      </Suspense>
    </div>
  )
}
