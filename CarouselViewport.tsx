"use client"

import { ReactNode, useEffect, useRef } from "react"
import styles from "./CustomCarousel.module.css"

type CarouselViewportProps = {
  totalSlides: number
  /** Number of slides visible in the viewport; used to compute track width. */
  visibleSlides: number
  trackOffsetPercent: number
  /** When using fixed slide width (number), track uses pixel width and transform */
  trackOffsetPx?: number
  trackWidthPx?: number
  /** Gap in pixels between slides. Applied to track when provided. */
  slideGap?: number
  /** When true, track uses gap and (if trackWidthPx set) pixel dimensions */
  useFixedSlideDimensions?: boolean
  /** Called with the viewport width in px when not using explicit slideWidth (for auto slideWidth calculation). */
  onViewportWidth?: (width: number) => void
  children: ReactNode
}

export default function CarouselViewport({
  totalSlides,
  visibleSlides,
  trackOffsetPercent,
  trackOffsetPx,
  trackWidthPx,
  slideGap,
  useFixedSlideDimensions,
  onViewportWidth,
  children,
}: CarouselViewportProps) {
  const viewportRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (onViewportWidth == null) return
    const el = viewportRef.current
    if (!el) return
    const ro = new ResizeObserver((entries) => {
      const entry = entries[0]
      if (entry) onViewportWidth(entry.contentRect.width)
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [onViewportWidth])

  const trackWidthPercent = (totalSlides * 100) / visibleSlides
  const usePixelTrack = trackWidthPx !== undefined && trackOffsetPx !== undefined

  const trackStyle: React.CSSProperties = usePixelTrack
    ? {
        width: trackWidthPx,
        transform: `translateX(-${trackOffsetPx}px)`,
        gap: slideGap ?? undefined,
      }
    : {
        width: `${trackWidthPercent}%`,
        transform: `translateX(-${trackOffsetPercent}%)`,
        gap: useFixedSlideDimensions && slideGap !== undefined ? slideGap : undefined,
      }

  return (
    <div ref={viewportRef} className={styles.viewport}>
      <div className={styles.track} style={trackStyle}>
        {children}
      </div>
    </div>
  )
}
