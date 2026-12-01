"use client"

import { useEffect, useRef, useState } from "react"
import { HomeBadge } from "@/components/shared/home-badge"

type ProcessStep = { title: string; text?: string; note?: string }

const deliverySteps: readonly ProcessStep[] = [
  {
    title: "Обсуждаем задачу",
    text: "Разбираемся в продукте и аудитории. Определяем объём работ, сроки и стоимость.",
  },
  {
    title: "Разрабатываем",
    text: "Продумываем структуру, согласуем дизайн и собираем сайт. Подключаем нужные интеграции.",
  },
  {
    title: "Запускаем",
    text: "Проверяем формы, скорость и работу на разных устройствах. Подключаем домен и публикуем сайт.",
  },
  {
    title: "Сопровождаем",
    text: "2 месяца поддержки после запуска включены в стоимость разработки. Помогаем с техническими вопросами и правкой контента.",
    note: "Дальнейшее сопровождение по желанию",
  },
]

export function DeliveryProcess({ steps = deliverySteps }: { steps?: readonly ProcessStep[] }) {
  const listRef = useRef<HTMLOListElement>(null)
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  useEffect(() => {
    const list = listRef.current
    if (!list || typeof IntersectionObserver === "undefined") return

    const items = Array.from(list.children)
    let observer: IntersectionObserver | undefined

    const observeViewportCenter = () => {
      observer?.disconnect()
      const intersecting = new Set<Element>()
      const center = Math.floor(document.documentElement.clientHeight / 2)
      const bottom = document.documentElement.clientHeight - center - 1

      observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) intersecting.add(entry.target)
          else intersecting.delete(entry.target)
        }

        const index = items.findLastIndex((item) => intersecting.has(item))
        setActiveIndex(index >= 0 ? index : list.getBoundingClientRect().bottom <= center ? items.length : null)
      }, { rootMargin: `-${center}px 0px -${bottom}px 0px` })

      items.forEach((item) => observer?.observe(item))
    }

    observeViewportCenter()
    window.addEventListener("resize", observeViewportCenter)
    return () => {
      observer?.disconnect()
      window.removeEventListener("resize", observeViewportCenter)
    }
  }, [steps.length])

  return (
    <div className="process-timeline">
      <div className="process-track" aria-hidden="true">
        <div className="process-progress" />
      </div>
      <ol ref={listRef} data-highlighted={activeIndex !== null && activeIndex < steps.length}>
        {steps.map((step, index) => (
          <li key={step.title} className="process-step" data-active={index === activeIndex} data-reached={activeIndex !== null && index <= activeIndex}>
            <div className="process-step-inner">
              <span className="process-dot" aria-hidden="true" />
              <div className="process-copy flex flex-col items-start gap-4">
                <HomeBadge>Этап 0{index + 1}</HomeBadge>
                <h3 className="process-step-title text-3xl font-medium tracking-tight lg:text-5xl">
                  {step.title}
                </h3>
                {step.text && (
                  <p className="max-w-md text-base leading-relaxed text-muted-foreground md:text-lg">
                    {step.text}
                  </p>
                )}
                {step.note && <HomeBadge>{step.note}</HomeBadge>}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
