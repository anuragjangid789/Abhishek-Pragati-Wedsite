import { createContext, useContext, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'

const LenisContext = createContext(null)
const ScrollRootContext = createContext(null)

/**
 * Hook to access the active Lenis instance from any nested section/component.
 */
export function useLenis() {
  return useContext(LenisContext)
}

/**
 * Hook to access the active scroll container ref (mockup viewport on desktop, null on mobile).
 */
export function useScrollRoot() {
  return useContext(ScrollRootContext)
}

/**
 * Lenis smooth scroll wrapper.
 * - On mobile, attaches to the global window scroll.
 * - On desktop, attaches to `wrapperRef.current` (the iPhone mockup's internal scroll viewport).
 */
export default function SmoothScroll({ children, wrapperRef = null }) {
  const contentRef = useRef(null)
  const [lenisInstance, setLenisInstance] = useState(null)

  useEffect(() => {
    const isScoped = Boolean(wrapperRef)
    if (isScoped && !wrapperRef.current) return

    const lenis = new Lenis({
      ...(isScoped
        ? {
            wrapper: wrapperRef.current,
            content: contentRef.current,
          }
        : {}),
      lerp: 0.1,
      duration: 1.2,
      smoothWheel: true,
    })

    setLenisInstance(lenis)

    let rafId = 0
    function raf(time) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }

    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
      setLenisInstance(null)
    }
  }, [wrapperRef])

  if (wrapperRef) {
    return (
      <ScrollRootContext.Provider value={wrapperRef}>
        <LenisContext.Provider value={lenisInstance}>
          <div ref={contentRef} className="w-full h-full">
            {children}
          </div>
        </LenisContext.Provider>
      </ScrollRootContext.Provider>
    )
  }

  return (
    <ScrollRootContext.Provider value={null}>
      <LenisContext.Provider value={lenisInstance}>
        {children}
      </LenisContext.Provider>
    </ScrollRootContext.Provider>
  )
}
