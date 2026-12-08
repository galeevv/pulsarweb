import { LoadingImage } from "@/components/shared/loading-image"
import { ImageIcon } from "lucide-react"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"

export type ProjectScreen = {
  name: string
  caption: string
  image?: { src: string; alt: string }
}

function MediaPlaceholder({ label, ratio }: { label: string; ratio: string }) {
  return (
    <div className={cn("relative flex min-w-0 flex-col items-center justify-center gap-3 overflow-hidden marketing-surface bg-background/50 p-6 text-center", ratio)}>
      <ImageIcon className="size-7 text-muted-foreground" aria-hidden="true" />
      <p className="text-sm font-medium">{label}</p>
      <p className="text-xs text-muted-foreground">Место для изображения</p>
    </div>
  )
}

export function ProjectScreenRows({ screens }: { screens: readonly ProjectScreen[] }) {
  return (
    <>
      {screens.map((screen, index) => (
        <article key={screen.name} className="home-service-panel" aria-labelledby={`project-screen-${index}`}>
          <Separator />
          <div className="grid items-stretch gap-8 py-10 lg:grid-cols-2 lg:gap-12 lg:py-12">
            {screen.image ? (
              <div className="marketing-surface relative aspect-[4/3] self-start overflow-hidden bg-muted">
                <LoadingImage
                  src={screen.image.src}
                  alt={screen.image.alt}
                  quality={100}
                  fill
                  sizes="(max-width: 1023px) 100vw, (max-width: 1399px) 50vw, 644px"
                  className="object-cover"
                />
              </div>
            ) : (
              <MediaPlaceholder label={screen.name} ratio="aspect-[3/2] self-start" />
            )}
            <div className="flex min-w-0 flex-col items-start justify-center gap-5">
              <h3 id={`project-screen-${index}`} className="text-3xl font-medium tracking-tight sm:text-4xl lg:text-5xl">{screen.name}</h3>
              <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">{screen.caption}</p>
            </div>
          </div>
        </article>
      ))}
    </>
  )
}
