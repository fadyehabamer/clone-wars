import type { CSSProperties } from 'react'
import './Bands.css'

export interface Strip {
  /** All values are percentages of the frame. */
  top: number
  height: number
  left: number
  right: number
}

interface BandsProps {
  src: string
  /** Other sizes of the same photo, with the `sizes` hint that goes with them. */
  srcSet?: string
  sizes?: string
  alt: string
  strips: Strip[]
  /** Play the opening sequence. Set it from the start to play on load. */
  open?: boolean
  /** Load ahead of everything else. For the photo at the top of the page. */
  priority?: boolean
  /** Hold the bands shut until `open` turns true, for a reveal on scroll. */
  armed?: boolean
  className?: string
}

/**
 * One photo seen through stadium-shaped bands, like the steel strips of the
 * Bernabéu facade. Every band is the same image clipped to a different slot,
 * so the picture stays continuous across the gaps.
 */
export function Bands({
  src,
  srcSet,
  sizes,
  alt,
  strips,
  open = false,
  armed = false,
  priority = false,
  className = '',
}: BandsProps) {
  const state = open ? 'bands--open' : armed ? 'bands--armed' : ''
  return (
    <div className={`bands ${state} ${className}`.trim()}>
      {strips.map((strip, index) => (
        <img
          key={index}
          className="bands__strip"
          // These come before src so they apply to the very first request.
          loading={priority ? undefined : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
          sizes={sizes}
          srcSet={srcSet}
          src={src}
          alt={index === 0 ? alt : ''}
          aria-hidden={index === 0 ? undefined : true}
          data-from={index % 2 === 0 ? 'left' : 'right'}
          decoding="async"
          style={
            {
              '--t': `${strip.top}%`,
              '--b': `${100 - strip.top - strip.height}%`,
              '--l': `${strip.left}%`,
              '--r': `${strip.right}%`,
              '--i': index,
            } as CSSProperties
          }
        />
      ))}
    </div>
  )
}
