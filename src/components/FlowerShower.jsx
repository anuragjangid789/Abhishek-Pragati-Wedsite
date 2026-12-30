import { motion } from 'framer-motion'

const SHOWER_ITEMS = [
  { id: 1, left: '6%', size: 20, delay: 0, duration: 15.5, sway: 18, rotate: 220, type: 'flower', shade: '#ff6f96' },
  { id: 2, left: '14%', size: 19, delay: 2.2, duration: 17.5, sway: -20, rotate: -190, type: 'leaf' },
  { id: 3, left: '23%', size: 15, delay: 1.1, duration: 14.8, sway: 15, rotate: 270, type: 'flower', shade: '#ff85a6' },
  { id: 4, left: '33%', size: 21, delay: 4.0, duration: 16.8, sway: -16, rotate: 200, type: 'leaf' },
  { id: 5, left: '43%', size: 22, delay: 0.6, duration: 18.2, sway: 22, rotate: -240, type: 'flower', shade: '#ff6f96' },
  { id: 6, left: '53%', size: 18, delay: 3.1, duration: 15.2, sway: -14, rotate: 260, type: 'leaf' },
  { id: 7, left: '62%', size: 17, delay: 5.2, duration: 17.0, sway: 17, rotate: -210, type: 'flower', shade: '#ff94b2' },
  { id: 8, left: '71%', size: 20, delay: 1.8, duration: 16.0, sway: -19, rotate: 240, type: 'leaf' },
  { id: 9, left: '80%', size: 21, delay: 4.5, duration: 17.4, sway: 13, rotate: -230, type: 'flower', shade: '#ff6f96' },
  { id: 10, left: '89%', size: 18, delay: 6.4, duration: 15.4, sway: -16, rotate: 190, type: 'leaf' },
  { id: 11, left: '94%', size: 15, delay: 2.8, duration: 16.6, sway: -15, rotate: -200, type: 'flower', shade: '#ff85a6' },
  { id: 12, left: '19%', size: 19, delay: 7.5, duration: 17.8, sway: 16, rotate: 250, type: 'leaf' },
  { id: 13, left: '48%', size: 16, delay: 8.4, duration: 17.2, sway: -18, rotate: -190, type: 'flower', shade: '#ff94b2' },
  { id: 14, left: '76%', size: 18, delay: 7.0, duration: 15.8, sway: 14, rotate: 220, type: 'leaf' },
]

function ShowerGraphic({ type, shade = '#ff6f96' }) {
  if (type === 'leaf') {
    return (
      <svg viewBox="0 0 32 32" className="h-full w-full drop-shadow-sm">
        {/* Curved Stem */}
        <path
          d="M8 26 Q14 16 24 6"
          fill="none"
          stroke="#5d8a2f"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        {/* Leaf Sprig Leaves */}
        <ellipse cx="10" cy="17" rx="3.4" ry="5.2" transform="rotate(-35 10 17)" fill="#9ad138" opacity="0.92" />
        <ellipse cx="18" cy="20" rx="3.2" ry="4.8" transform="rotate(55 18 20)" fill="#7cb82f" opacity="0.92" />
        <ellipse cx="15" cy="10" rx="3" ry="4.6" transform="rotate(-25 15 10)" fill="#a5db44" opacity="0.92" />
        <ellipse cx="22" cy="14" rx="2.8" ry="4.4" transform="rotate(60 22 14)" fill="#8cc636" opacity="0.92" />
        <ellipse cx="24" cy="6.5" rx="2.5" ry="3.8" transform="rotate(35 24 6.5)" fill="#9ad138" opacity="0.92" />
      </svg>
    )
  }

  // 5-Petal Pink Blossom matching reference image
  const angles = [0, 72, 144, 216, 288]
  return (
    <svg viewBox="0 0 32 32" className="h-full w-full drop-shadow-sm">
      <g opacity="0.9">
        {angles.map((deg) => (
          <ellipse
            key={deg}
            cx="16"
            cy="8.6"
            rx="4.8"
            ry="6.6"
            fill={shade}
            transform={`rotate(${deg} 16 16)`}
          />
        ))}
      </g>
      {/* Delicate white-lavender stamen center */}
      <g stroke="#fdf2f8" strokeWidth="1.3" strokeLinecap="round">
        {angles.map((deg) => (
          <line
            key={deg}
            x1="16"
            y1="16"
            x2="16"
            y2="12.2"
            transform={`rotate(${deg + 36} 16 16)`}
          />
        ))}
      </g>
      <circle cx="16" cy="16" r="2.1" fill="#f3e8ff" />
    </svg>
  )
}

/**
 * Global continuous flower & leaf sprig shower across the whole website.
 * Non-interactive (pointer-events-none) so scrolling, buttons, and scratching work unimpeded.
 */
export default function FlowerShower({ isDesktop = false }) {
  return (
    <div
      aria-hidden="true"
      className={`${
        isDesktop ? 'absolute inset-0 z-[980]' : 'fixed inset-0 z-40'
      } pointer-events-none overflow-hidden`}
    >
      {SHOWER_ITEMS.map((item) => (
        <motion.div
          key={item.id}
          initial={{ y: '-8vh', x: 0, rotate: 0, opacity: 0 }}
          animate={{
            y: ['-8vh', '108vh'],
            x: [0, item.sway, -item.sway * 0.65, item.sway * 0.45],
            rotate: [0, item.rotate],
            opacity: [0, 0.88, 0.88, 0],
          }}
          transition={{
            duration: item.duration,
            delay: item.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{
            position: 'absolute',
            top: 0,
            left: item.left,
            width: `${item.size}px`,
            height: `${item.size}px`,
          }}
        >
          <ShowerGraphic type={item.type} shade={item.shade} />
        </motion.div>
      ))}
    </div>
  )
}
