import { motion } from 'framer-motion'
import openingPageImg from '../assets/opening page.jpg'

/**
 * Full-screen Opening Page shown on initial load.
 * Clicking/tapping anywhere triggers a slow, dreamy cross-fade + soft-blur blend
 * into Artboard 1 (HomeSection).
 */
export default function OpeningScreen({ onEnter, isDesktop = false }) {
  return (
    <motion.div
      role="button"
      tabIndex={0}
      aria-label="Tap to open wedding invitation"
      onClick={onEnter}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onEnter()
        }
      }}
      initial={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
      exit={{ opacity: 0, scale: 1.06, filter: 'blur(10px)' }}
      transition={{ duration: 2.2, ease: [0.25, 0.1, 0.25, 1] }}
      className={`${
        isDesktop ? 'absolute inset-0 z-[990]' : 'fixed inset-0 z-50'
      } cursor-pointer select-none overflow-hidden bg-[#1a0812]`}
    >
      <img
        src={openingPageImg}
        alt="Wedding Invitation Cover"
        className="block h-full w-full object-cover object-center"
        draggable={false}
      />

      {/* Subtle bottom tap hint */}
      <motion.div
        exit={{ opacity: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="pointer-events-none absolute inset-x-0 bottom-[6%] flex justify-center"
      >
        <span
          className="animate-pulse rounded-full border border-[#e5cb8d]/80 bg-[#1a0812]/55 px-5 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-[#fcf7ec] backdrop-blur-sm"
          style={{ fontFamily: "'Lora', serif" }}
        >
          Tap to Open
        </span>
      </motion.div>
    </motion.div>
  )
}
