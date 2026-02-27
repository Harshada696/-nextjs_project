"use client"

import { useState, useEffect, useLayoutEffect, useCallback, useRef } from "react"
import styles from "./CustomCarousel.module.css"
import CarouselArrows from "./CarouselArrows"
import CarouselViewport from "./CarouselViewport"
import CarouselSlide from "./CarouselSlide"
import type { CarouselImage } from "./types"

export type { CarouselImage }

/** Normalize dimension to CSS value: number → "Npx", string → as-is */
function toCssDimension(value: number | string | undefined): string | undefined {
  if (value === undefined) return undefined
  return typeof value === "number" ? `${value}px` : value
}

export type CustomCarouselProps = {
  images: CarouselImage[]
  autoPlayInterval?: number
  className?: string
  /** Number of slides visible at a time. Slide width is derived from this and carousel width. Default: 3. */
  visibleSlides?: number
  /** Gap in pixels between two slides. When omitted, uses CSS default (padding-based spacing). */
  slideGap?: number
  /** Carousel wrapper width (e.g. "100%", "800px", 800). When omitted, uses CSS default (100%). */
  carouselWidth?: number | string
  /** Carousel wrapper height (e.g. "400px", 400). When omitted, no fixed height. */
  carouselHeight?: number | string
  /** Each slide's width in px or CSS value. When omitted, uses responsive percent-based layout from visibleSlides. */
  slideWidth?: number | string
  /** Each slide's height in px or CSS value. When omitted, uses CSS default (auto/aspect-ratio). */
  slideHeight?: number | string
}

const DEFAULT_VISIBLE_SLIDES = 3

export default function CustomCarousel({
  images,
  autoPlayInterval = 3000,
  className = "",
  visibleSlides = DEFAULT_VISIBLE_SLIDES,
  slideGap,
  carouselWidth,
  carouselHeight,
  slideWidth,
  slideHeight,
}: CustomCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [truncatedIds, setTruncatedIds] = useState<Set<string>>(new Set())
  const [viewportWidth, setViewportWidth] = useState<number | null>(null)
  const descRefs = useRef<Record<string, HTMLDivElement | null>>({})
  const total = images.length

  const handleViewportWidth = useCallback((width: number) => {
    setViewportWidth(width)
  }, [])

  const goToPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + total) % total)
  }, [total])

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % total)
  }, [total])

  useEffect(() => {
    if (total <= 0) return
    const timer = setInterval(goToNext, autoPlayInterval)
    return () => clearInterval(timer)
  }, [total, autoPlayInterval, goToNext])

  useLayoutEffect(() => {
    const next = new Set<string>()
    Object.entries(descRefs.current).forEach(([id, el]) => {
      if (el && el.scrollHeight > el.clientHeight) next.add(id)
    })
    setTruncatedIds(next)
  }, [images, currentIndex])

  const registerDescRef = useCallback((id: string) => (el: HTMLDivElement | null) => {
    if (el) descRefs.current[id] = el
    else delete descRefs.current[id]
  }, [])

  if (!images.length) return null

  const visibleCount = Math.max(1, Math.floor(visibleSlides))
  const gap = slideGap ?? 0
  const useExplicitSlideWidth = slideWidth !== undefined && slideWidth !== null

  /** When no explicit slideWidth: slideWidth = (carouselWidth - totalGapWidth) / visibleSlides (viewport = carousel width) */
  const totalGapWidth = (visibleCount - 1) * gap
  const computedSlideWidth =
    !useExplicitSlideWidth && viewportWidth != null && viewportWidth > 0
      ? Math.max(0, (viewportWidth - totalGapWidth) / visibleCount)
      : null
  const useComputedWidth = computedSlideWidth != null && computedSlideWidth > 0
  const effectiveSlideWidth: number | string | undefined =
    useExplicitSlideWidth ? slideWidth : (useComputedWidth ? computedSlideWidth : undefined)

  const useFixedSlideWidth = useExplicitSlideWidth || useComputedWidth
  const slideWidthPx =
    typeof effectiveSlideWidth === "number"
      ? effectiveSlideWidth
      : useExplicitSlideWidth && typeof slideWidth === "number"
        ? slideWidth
        : undefined

  const trackOffsetPercent = (currentIndex * 100) / total
  const slideWidthPercent = 100 / total

  const trackWidthPx =
    slideWidthPx != null ? total * slideWidthPx + (total - 1) * gap : undefined
  const trackOffsetPx =
    slideWidthPx != null ? currentIndex * (slideWidthPx + gap) : undefined

  const wrapperStyle: React.CSSProperties = {}
  const w = toCssDimension(carouselWidth)
  const h = toCssDimension(carouselHeight)
  if (w !== undefined) wrapperStyle.width = w
  if (h !== undefined) wrapperStyle.height = h

  return (
    <div
      className={`${styles.wrapper} ${className}`}
      style={Object.keys(wrapperStyle).length ? wrapperStyle : undefined}
      data-visible-slides={!useExplicitSlideWidth ? visibleCount : undefined}
    >
      <CarouselArrows onPrev={goToPrev} onNext={goToNext}>
        <CarouselViewport
          totalSlides={total}
          visibleSlides={visibleCount}
          trackOffsetPercent={trackOffsetPercent}
          trackOffsetPx={trackOffsetPx}
          trackWidthPx={trackWidthPx}
          slideGap={slideGap}
          useFixedSlideDimensions={useFixedSlideWidth}
          onViewportWidth={!useExplicitSlideWidth ? handleViewportWidth : undefined}
        >
        {images.map((item) => (
          <CarouselSlide
            key={item.id}
            item={item}
            slideWidthPercent={slideWidthPercent}
            slideWidth={effectiveSlideWidth}
            slideHeight={slideHeight}
            descRef={registerDescRef(item.id)}
            isTruncated={truncatedIds.has(item.id)}
          />
        ))}
      </CarouselViewport>
      </CarouselArrows>
    </div>
  )
}
