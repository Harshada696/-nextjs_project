'use client'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import type { CraftImage } from './types'
import CraftPreview from './CraftPreview'
import CraftArrow from './CraftArrow'

type Props = {
  images: CraftImage[]
  initialIndex?: number
}

export default function CraftStreetCarousel({
  images,
  initialIndex = 0,
}: Props) {
  const [mounted, setMounted] = useState(false)
  const [index, setIndex] = useState(initialIndex)
  const autoSlideRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => setMounted(true), [])

  const prevIndex = (index - 1 + images.length) % images.length
  const nextIndex = (index + 1) % images.length

  const next = () =>
    setIndex((i) => (i + 1) % images.length)

  const prev = () =>
    setIndex((i) => (i - 1 + images.length) % images.length)

  const startAutoSlide = () => {
    if (!autoSlideRef.current)
      autoSlideRef.current = setInterval(next, 3500)
  }

  const stopAutoSlide = () => {
    if (autoSlideRef.current) {
      clearInterval(autoSlideRef.current)
      autoSlideRef.current = null
    }
  }

  useEffect(() => {
    if (!mounted) return
    const t = setTimeout(startAutoSlide, 100)
    return () => {
      clearTimeout(t)
      stopAutoSlide()
    }
  }, [mounted])

  if (!mounted || images.length === 0) return null

  return (
    <section className="w-full py-12 sm:py-16 lg:py-24 text-center">
      <div
        onMouseEnter={stopAutoSlide}
        onMouseLeave={startAutoSlide}
        className="relative w-full flex items-center justify-center gap-4 sm:gap-6 md:gap-8 lg:gap-10 xl:gap-12 px-4 sm:px-6 lg:px-8 min-h-[200px] sm:min-h-[260px]"
      >
        {/* LEFT PREVIEW - hidden on xs to avoid cramping */}
        <div className="hidden sm:block flex-shrink-0">
          <CraftPreview
            image={images[prevIndex].img}
            onClick={prev}
          />
        </div>

        {/* MAIN IMAGE - responsive: scales with viewport and grows on large screens */}
        <div className="flex-shrink-0 z-10 w-[88vw] max-w-[320px] sm:w-[70vw] sm:max-w-[400px] md:w-[55vw] md:max-w-[480px] lg:w-[45vw] lg:max-w-[560px] xl:w-[40vw] xl:max-w-[640px]">
          <Link href={images[index].link}>
            <div className="aspect-[4/3] overflow-hidden rounded-lg sm:rounded-xl shadow-lg sm:shadow-xl">
              <img
                src={images[index].img}
                alt=""
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
              />
            </div>
          </Link>
        </div>

        {/* RIGHT PREVIEW */}
        <div className="hidden sm:block flex-shrink-0">
          <CraftPreview
            image={images[nextIndex].img}
            onClick={next}
          />
        </div>

        {/* ARROWS - responsive position */}
        <CraftArrow direction="left" onClick={prev} />
        <CraftArrow direction="right" onClick={next} />
      </div>
    </section>
  )
}
