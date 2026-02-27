'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

type CraftArrowProps = {
  direction: 'left' | 'right'
  onClick: () => void
}

const baseStyle = {
  border: '1px solid rgba(196, 154, 74, 0.65)',
  background: 'radial-gradient(circle at top, rgba(255, 245, 225, 0.95), rgba(232, 200, 140, 0.9))',
  color: '#5a3a1c',
  cursor: 'pointer' as const,
  boxShadow: 'inset 0 1px 4px rgba(255, 255, 255, 0.7), 0 10px 22px rgba(90, 60, 25, 0.35)',
  transition: 'transform 0.3s ease, box-shadow 0.3s ease, background 0.3s ease',
}

const hoverStyle = {
  transform: 'translateY(-50%) scale(1.08)',
  background: 'radial-gradient(circle at top, rgba(255,250,235,1), rgba(214,174,96,0.95))',
  boxShadow: 'inset 0 1px 6px rgba(255,255,255,0.8), 0 14px 28px rgba(90,60,25,0.45)',
}

export default function CraftArrow({
  direction,
  onClick,
}: CraftArrowProps) {
  const isLeft = direction === 'left'
  const [isHovered, setIsHovered] = useState(false)

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`absolute top-1/2 -translate-y-1/2 z-20
        w-10 h-10 sm:w-14 sm:h-14 rounded-full
        flex items-center justify-center
        ${isLeft ? 'left-2 sm:left-4 md:left-6' : 'right-2 sm:right-4 md:right-6'}`}
      style={{
        ...baseStyle,
        ...(isHovered ? hoverStyle : { transform: 'translateY(-50%)' }),
      }}
      type="button"
      aria-label={isLeft ? 'Previous slide' : 'Next slide'}
    >
      {isLeft ? (
        <ChevronLeft className="w-5 h-5 sm:w-3 sm:h-3" strokeWidth={2.5} />
      ) : (
        <ChevronRight className="w-5 h-5 sm:w-3 sm:h-3" strokeWidth={2.5} />
      )}
    </button> 
  )
}   
