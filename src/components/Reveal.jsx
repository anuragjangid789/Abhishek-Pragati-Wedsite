import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { useLenis, useScrollRoot } from './SmoothScroll'

const OFFSETS = {
  up: { y: 22, x: 0, scale: 1 },
  down: { y: -22, x: 0, scale: 1 },
  left: { x: -26, y: 0, scale: 1 },
  right: { x: 26, y: 0, scale: 1 },
  scale: { x: 0, y: 0, scale: 0.9 },
}

const EASE = [0.22, 1, 0.36, 1]

/**
 * Scroll-triggered smooth reveal wrapper for text and decorative elements.
 * Uses getBoundingClientRect() against the active scroll root (iPhone mockup
 * viewport on desktop, window viewport on mobile) so 3D preserve-3d transforms
 * never block IntersectionObserver triggers.
 */
export default function Reveal({
  children,
  direction = 'up',
  delay = 0,
  duration = 0.75,
  className = '',
  style,
}) {
  const elRef = useRef(null)
  const scrollRootRef = useScrollRoot()
  const lenis = useLenis()
  const [isVisible, setIsVisible] = useState(false)

  const offset = OFFSETS[direction] || OFFSETS.up

  useEffect(() => {
    if (isVisible) return

    const checkVisibility = () => {
      const el = elRef.current
      if (!el) return

      const elRect = el.getBoundingClientRect()
      const rootEl = scrollRootRef?.current
      const rootRect = rootEl
        ? rootEl.getBoundingClientRect()
        : { top: 0, bottom: window.innerHeight }

      if (elRect.height === 0 && elRect.width === 0) return

      const margin = 12
      if (elRect.top <= rootRect.bottom - margin && elRect.bottom >= rootRect.top + margin) {
        setIsVisible(true)
      }
    }

    const rafId = requestAnimationFrame(checkVisibility)

    const rootEl = scrollRootRef?.current
    const scrollTarget = rootEl || window
    scrollTarget.addEventListener('scroll', checkVisibility, { passive: true })
    window.addEventListener('resize', checkVisibility, { passive: true })

    if (lenis) {
      lenis.on('scroll', checkVisibility)
    }

    return () => {
      cancelAnimationFrame(rafId)
      scrollTarget.removeEventListener('scroll', checkVisibility)
      window.removeEventListener('resize', checkVisibility)
      if (lenis) {
        lenis.off('scroll', checkVisibility)
      }
    }
  }, [isVisible, lenis, scrollRootRef])

  return (
    <motion.div
      ref={elRef}
      initial={{ opacity: 0, x: offset.x, y: offset.y, scale: offset.scale }}
      animate={
        isVisible
          ? { opacity: 1, x: 0, y: 0, scale: 1 }
          : { opacity: 0, x: offset.x, y: offset.y, scale: offset.scale }
      }
      transition={{
        duration,
        delay,
        ease: EASE,
      }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  )
}
