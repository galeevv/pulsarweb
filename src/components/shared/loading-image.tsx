"use client"

import Image, { type ImageProps } from "next/image"
import { useState } from "react"
import { Spinner } from "@/components/ui/spinner"

function ImageWithIndicator({ alt, onLoad, onError, ...props }: ImageProps) {
  const [settled, setSettled] = useState(false)

  return (
    <>
      <Image
        {...props}
        alt={alt}
        onLoad={(event) => {
          setSettled(true)
          onLoad?.(event)
        }}
        onError={(event) => {
          setSettled(true)
          onError?.(event)
        }}
      />
      {!settled && (
        <div className="pointer-events-none absolute inset-0 z-10 grid place-items-center [@media(scripting:none)]:hidden">
          <Spinner
            aria-hidden={alt === "" || undefined}
            aria-label="Загрузка изображения"
            className="size-6 text-muted-foreground motion-reduce:animate-none"
          />
        </div>
      )}
    </>
  )
}

export function LoadingImage(props: ImageProps) {
  const { src } = props
  const key = typeof src === "string" ? src : "default" in src ? src.default.src : src.src
  return <ImageWithIndicator key={key} {...props} />
}
