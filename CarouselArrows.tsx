"use client"

import { ReactNode } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import styles from "./CustomCarousel.module.css"

const ARROW_STYLE = {
  border: "1px solid rgba(196, 154, 74, 0.65)",
  background:
    "radial-gradient(circle at top, rgba(255, 245, 225, 0.95), rgba(232, 200, 140, 0.9))",
  color: "#5a3a1c",
  boxShadow:
    "inset 0 1px 4px rgba(255, 255, 255, 0.7), 0 10px 22px rgba(90, 60, 25, 0.35)",
} as const

type CarouselArrowsProps = {
  onPrev: () => void
  onNext: () => void
  children: ReactNode
}

export default function CarouselArrows({ onPrev, onNext, children }: CarouselArrowsProps) {
  return (
    <>
      <button
        type="button"
        onClick={onPrev}
        className={styles.arrowLeft}
        style={ARROW_STYLE}
        aria-label="Previous slide"
      >
        <ChevronLeft className={styles.arrowIcon} strokeWidth={2.5} />
      </button>
      {children}
      <button
        type="button"
        onClick={onNext}
        className={styles.arrowRight}
        style={ARROW_STYLE}
        aria-label="Next slide"
      >
        <ChevronRight className={styles.arrowIcon} strokeWidth={2.5} />
      </button>
    </>
  )
}
