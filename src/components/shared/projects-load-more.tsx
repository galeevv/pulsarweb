"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import { Button } from "@/components/ui/button"

const PROJECTS_BATCH_SIZE = 2

export function ProjectsLoadMore({ cards }: { cards: ReactNode[] }) {
  const [visibleCount, setVisibleCount] = useState(PROJECTS_BATCH_SIZE)
  const gridRef = useRef<HTMLDivElement>(null)
  const firstNewCard = useRef<number | null>(null)

  useEffect(() => {
    if (firstNewCard.current === null) return

    gridRef.current?.children[firstNewCard.current]?.querySelector("a")?.focus({ preventScroll: true })
    firstNewCard.current = null
  }, [visibleCount])

  return (
    <>
      <div id="home-project-cards" ref={gridRef} className="grid gap-6 md:grid-cols-2">
        {cards.slice(0, visibleCount)}
      </div>
      {visibleCount < cards.length && (
        <div className="mt-8 flex justify-center">
          <Button
            type="button"
            variant="outline"
            size="lg"
            aria-controls="home-project-cards"
            onClick={() => {
              firstNewCard.current = visibleCount
              setVisibleCount(Math.min(visibleCount + PROJECTS_BATCH_SIZE, cards.length))
            }}
          >
            Показать ещё
          </Button>
        </div>
      )}
    </>
  )
}
