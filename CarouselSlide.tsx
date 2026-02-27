"use client"

import type { CarouselImage } from "./types"
import styles from "./CustomCarousel.module.css"

/** Normalize dimension to CSS value: number → "Npx", string → as-is */
function toCssDimension(value: number | string | undefined): string | undefined {
  if (value === undefined) return undefined
  return typeof value === "number" ? `${value}px` : value
}

type CarouselSlideProps = {
  item: CarouselImage
  slideWidthPercent: number
  /** When set, overrides percent-based width (number = px, string = CSS value). */
  slideWidth?: number | string
  /** When set, applied to the slide card (number = px, string = CSS value). */
  slideHeight?: number | string
  descRef: (el: HTMLDivElement | null) => void
  isTruncated: boolean
}

export default function CarouselSlide({
  item,
  slideWidthPercent,
  slideWidth,
  slideHeight,
  descRef,
  isTruncated,
}: CarouselSlideProps) {
  const cellStyle: React.CSSProperties =
    slideWidth !== undefined && slideWidth !== null
      ? { flex: `0 0 ${typeof slideWidth === "number" ? `${slideWidth}px` : slideWidth}` }
      : { flexBasis: `${slideWidthPercent}%` }

  const cardStyle: React.CSSProperties = {}
  const h = toCssDimension(slideHeight)
  if (h !== undefined) cardStyle.height = h

  return (
    <div className={styles.slideCell} style={cellStyle}>
      <div className={styles.sliderCard} style={Object.keys(cardStyle).length ? cardStyle : undefined}>
        <div className={styles.cardImageBox}>
          <img src={item.src} alt={item.alt ?? ""} draggable={false} />
          {item.artisanTag != null && (
            <span className={styles.artisanTag}>{item.artisanTag}</span>
          )}
        </div>
        <div className={styles.cardInfo}>
          {item.title != null && (
            <div className={styles.cardTitle}>{item.title}</div>
          )}
          {item.description != null && (
            <div className={styles.cardDescWrap}>
              <div ref={descRef} className={styles.cardDesc}>
                {item.description}
              </div>
              {isTruncated && (
                <div className={styles.readMoreWrap}>
                  <button type="button" className={styles.readMoreBtn}>
                    Read more
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
