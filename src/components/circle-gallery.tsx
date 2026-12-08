"use client"

import { LoadingImage } from "@/components/shared/loading-image"
import { useEffect, useRef, type CSSProperties } from "react"
import gsap from "gsap"
import { Draggable } from "gsap/Draggable"
import { InertiaPlugin } from "gsap/InertiaPlugin"

gsap.registerPlugin(Draggable, InertiaPlugin)

type CircleGalleryProps = {
  images: { src: string; alt: string }[]
}

export function CircleGallery({ images }: CircleGalleryProps) {
  const wheelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const wheel = wheelRef.current
    if (!wheel) return

    const cards = Array.from(wheel.querySelectorAll<HTMLElement>("[data-circle-card]"))
    const media = gsap.matchMedia()

    media.add({
      motion: "(prefers-reduced-motion: no-preference)",
      mouse: "(hover: hover) and (pointer: fine)",
    }, ({ conditions }) => {
      if (!conditions?.motion) return

      const setCardRotation = gsap.quickSetter(cards, "rotation", "deg")
      const keepCardsUpright = () => setCardRotation(-Number(gsap.getProperty(wheel, "rotation")))
      let spin: gsap.core.Tween | undefined
      let inView = false
      let drag: Draggable | undefined

      const syncSpin = () => {
        spin?.kill()
        if (!inView || document.hidden || drag?.isPressed || drag?.isThrowing) return

        spin = gsap.to(wheel, {
          rotation: "+=360",
          duration: 45,
          ease: "none",
          repeat: -1,
          onUpdate: keepCardsUpright,
        })
      }

      if (conditions.mouse) {
        [drag] = Draggable.create(wheel, {
          type: "rotation",
          trigger: cards,
          inertia: true,
          maxDuration: 1,
          onPressInit: () => spin?.kill(),
          onRelease: syncSpin,
          onDrag: keepCardsUpright,
          onThrowUpdate: keepCardsUpright,
          onThrowComplete: syncSpin,
        })
      }

      const observer = new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting
        syncSpin()
      })
      observer.observe(wheel)
      document.addEventListener("visibilitychange", syncSpin)

      return () => {
        observer.disconnect()
        document.removeEventListener("visibilitychange", syncSpin)
        spin?.kill()
        drag?.tween?.kill()
        drag?.kill()
      }
    })

    return () => media.revert()
  }, [images])

  return (
    <div
      ref={wheelRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 [--orbit-radius:min(37vw,33svh,27rem)] [--orbit-card:min(23vw,19svh,16rem)]"
    >
      {images.map(({ src }, index) => (
        <div
          key={src}
          className="absolute top-1/2 left-1/2 w-(--orbit-card) -translate-x-1/2 -translate-y-1/2 [margin-left:calc(cos(var(--orbit-angle))*var(--orbit-radius))] [margin-top:calc(sin(var(--orbit-angle))*var(--orbit-radius))]"
          style={{ "--orbit-angle": `${(index * 360) / images.length}deg` } as CSSProperties}
        >
          <div
            data-circle-card
            className="relative aspect-[4/3] select-none overflow-hidden rounded-lg bg-muted sm:rounded-2xl [@media(hover:hover)_and_(pointer:fine)_and_(prefers-reduced-motion:no-preference)]:pointer-events-auto"
          >
            <LoadingImage
              src={src}
              alt=""
              fill
              loading="eager"
              sizes="(max-width: 680px) 23vw, 256px"
              draggable={false}
              className="pointer-events-none object-cover"
            />
          </div>
        </div>
      ))}
    </div>
  )
}
