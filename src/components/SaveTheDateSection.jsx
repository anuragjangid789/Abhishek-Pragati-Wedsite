import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Reveal from './Reveal'

// Target wedding date: 28th January 2027 (IST)
const WEDDING_TARGET_MS = new Date('2027-01-28T00:00:00+05:30').getTime()

const PETALS = [
  { id: 1, left: '6%', size: '3.2cqw', delay: 0, duration: 7.5, sway: 14, rotate: 240, color: '#f472b6', type: 'petal' },
  { id: 2, left: '16%', size: '3.8cqw', delay: 1.4, duration: 8.8, sway: -16, rotate: -190, color: '#fbcfe8', type: 'flower' },
  { id: 3, left: '26%', size: '2.8cqw', delay: 0.7, duration: 6.9, sway: 12, rotate: 300, color: '#fb7185', type: 'petal' },
  { id: 4, left: '38%', size: '3.4cqw', delay: 2.3, duration: 8.2, sway: -14, rotate: 210, color: '#f59e0b', type: 'petal' },
  { id: 5, left: '50%', size: '3.6cqw', delay: 0.4, duration: 9.1, sway: 18, rotate: -260, color: '#f472b6', type: 'flower' },
  { id: 6, left: '62%', size: '2.9cqw', delay: 1.9, duration: 7.3, sway: -12, rotate: 280, color: '#fda4af', type: 'petal' },
  { id: 7, left: '72%', size: '3.5cqw', delay: 3.1, duration: 8.5, sway: 15, rotate: -220, color: '#fbbf24', type: 'flower' },
  { id: 8, left: '82%', size: '3cqw', delay: 1.1, duration: 7.8, sway: -18, rotate: 250, color: '#f472b6', type: 'petal' },
  { id: 9, left: '91%', size: '3.4cqw', delay: 2.7, duration: 8.4, sway: 10, rotate: -240, color: '#fb7185', type: 'flower' },
  { id: 10, left: '11%', size: '2.6cqw', delay: 4.0, duration: 7.6, sway: -15, rotate: 190, color: '#fbbf24', type: 'petal' },
  { id: 11, left: '44%', size: '3.1cqw', delay: 3.6, duration: 8.0, sway: 14, rotate: -210, color: '#fbcfe8', type: 'petal' },
  { id: 12, left: '68%', size: '3.3cqw', delay: 4.8, duration: 8.9, sway: -13, rotate: 260, color: '#f472b6', type: 'petal' },
]

const CONFETTI_COLORS = [
  '#ef4444', // ruby red
  '#ec4899', // hot pink
  '#f59e0b', // marigold
  '#facc15', // sunshine yellow
  '#10b981', // emerald
  '#38bdf8', // sky blue
  '#a855f7', // royal violet
  '#fb7185', // coral rose
]

function PetalGraphic({ type, color }) {
  if (type === 'flower') {
    return (
      <svg viewBox="0 0 24 24" className="h-full w-full drop-shadow-sm">
        <g fill={color} opacity="0.88">
          <ellipse cx="12" cy="5.5" rx="3.2" ry="4.8" />
          <ellipse cx="12" cy="18.5" rx="3.2" ry="4.8" />
          <ellipse cx="5.5" cy="12" rx="4.8" ry="3.2" />
          <ellipse cx="18.5" cy="12" rx="4.8" ry="3.2" />
        </g>
        <circle cx="12" cy="12" r="2.4" fill="#fde68a" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 20 28" className="h-full w-full drop-shadow-sm">
      <path
        d="M10 1 C15 6, 18 14, 10 26 C2 14, 5 6, 10 1 Z"
        fill={color}
        opacity="0.85"
      />
    </svg>
  )
}

function getTimeRemaining() {
  const diff = Math.max(0, WEDDING_TARGET_MS - Date.now())
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
  const minutes = Math.floor((diff / (1000 * 60)) % 60)
  const seconds = Math.floor((diff / 1000) % 60)

  return {
    days: String(days).padStart(2, '0'),
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
  }
}

/**
 * Interactive Scratch Card + Live Countdown Section with Petals & Flower Shower
 * Placed between HomeSection (Page 1) and CoupleSection (Page 2).
 */
export default function SaveTheDateSection() {
  const canvasRef = useRef(null)
  const confettiCanvasRef = useRef(null)
  const sectionRef = useRef(null)
  const isDrawingRef = useRef(false)
  const lastPointRef = useRef(null)
  const strokeCountRef = useRef(0)
  const foilDrawnRef = useRef(false)

  const [isRevealed, setIsRevealed] = useState(false)
  const [timeLeft, setTimeLeft] = useState(getTimeRemaining)

  // Real-physics 60fps party-bomb confetti engine on reveal
  useEffect(() => {
    if (!isRevealed) return
    const confettiCanvas = confettiCanvasRef.current
    const section = sectionRef.current
    if (!confettiCanvas || !section) return

    const width = confettiCanvas.offsetWidth
    const height = confettiCanvas.offsetHeight
    if (!width || !height) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    confettiCanvas.width = Math.round(width * dpr)
    confettiCanvas.height = Math.round(height * dpr)
    const ctx = confettiCanvas.getContext('2d')
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

    const spawnCannon = (originX, originY, baseAngle, spreadAngle, count) => {
      const list = []
      for (let i = 0; i < count; i++) {
        const angle = baseAngle + (Math.random() - 0.5) * spreadAngle
        const speed = width * 0.01 + Math.random() * (width * 0.018)
        const shapes = ['rect', 'streamer', 'circle', 'star']
        list.push({
          x: originX,
          y: originY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: width * (0.015 + Math.random() * 0.015),
          color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
          shape: shapes[Math.floor(Math.random() * shapes.length)],
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.11,
          tiltPhase: Math.random() * Math.PI * 2,
          tiltSpeed: 0.045 + Math.random() * 0.055,
          wobblePhase: Math.random() * Math.PI * 2,
          drag: 0.952 + Math.random() * 0.014,
          gravity: width * 0.00018,
          maxFallSpeed: width * 0.0032,
          alpha: 1,
        })
      }
      return list
    }

    // Origin aligned with the scratch card inside the extended canvas
    const originY = height * 0.54
    const particles = [
      ...spawnCannon(width * 0.12, originY, -Math.PI * 0.36, 1.35, 48),
      ...spawnCannon(width * 0.88, originY, -Math.PI * 0.64, 1.35, 48),
      ...spawnCannon(width * 0.5, originY, -Math.PI * 0.5, 2.2, 40),
    ]

    // Brief golden-white popper flash at the three launch points
    let flashAlpha = 0.85
    const flashPoints = [
      { x: width * 0.14, y: originY },
      { x: width * 0.86, y: originY },
      { x: width * 0.5, y: originY },
    ]

    let rafId = 0
    const tick = () => {
      ctx.clearRect(0, 0, width, height)
      let alive = false

      if (flashAlpha > 0.02) {
        alive = true
        for (const fp of flashPoints) {
          const rad = width * 0.14 * (1 - flashAlpha * 0.5)
          const g = ctx.createRadialGradient(fp.x, fp.y, 0, fp.x, fp.y, rad)
          g.addColorStop(0, `rgba(255, 240, 170, ${flashAlpha})`)
          g.addColorStop(1, 'rgba(255, 240, 170, 0)')
          ctx.fillStyle = g
          ctx.beginPath()
          ctx.arc(fp.x, fp.y, rad, 0, Math.PI * 2)
          ctx.fill()
        }
        flashAlpha *= 0.88
      }

      for (const p of particles) {
        p.vx *= p.drag
        p.vy = Math.min(p.maxFallSpeed, p.vy * p.drag + p.gravity)
        p.wobblePhase += 0.045
        p.tiltPhase += p.tiltSpeed
        p.rotation += p.vRot

        p.x += p.vx + Math.sin(p.wobblePhase) * 0.42
        p.y += p.vy

        if (p.y > height * 0.78) {
          p.alpha = Math.max(0, p.alpha - 0.011)
        }
        if (p.alpha <= 0.01 || p.y > height + 30) continue
        alive = true

        ctx.save()
        ctx.globalAlpha = p.alpha
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rotation)
        ctx.scale(1, Math.cos(p.tiltPhase))
        ctx.fillStyle = p.color
        ctx.strokeStyle = p.color

        if (p.shape === 'circle') {
          ctx.beginPath()
          ctx.arc(0, 0, p.size * 0.42, 0, Math.PI * 2)
          ctx.fill()
        } else if (p.shape === 'star') {
          const r = p.size * 0.68
          ctx.beginPath()
          for (let s = 0; s < 4; s++) {
            const a = (s * Math.PI) / 2
            ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r)
            ctx.lineTo(
              Math.cos(a + Math.PI / 4) * (r * 0.35),
              Math.sin(a + Math.PI / 4) * (r * 0.35)
            )
          }
          ctx.closePath()
          ctx.fill()
        } else if (p.shape === 'streamer') {
          ctx.lineWidth = Math.max(1.5, p.size * 0.28)
          ctx.lineCap = 'round'
          ctx.beginPath()
          ctx.moveTo(-p.size * 0.9, 0)
          ctx.quadraticCurveTo(-p.size * 0.3, -p.size * 0.6, 0, 0)
          ctx.quadraticCurveTo(p.size * 0.3, p.size * 0.6, p.size * 0.9, 0)
          ctx.stroke()
        } else {
          ctx.fillRect(-p.size * 0.48, -p.size * 0.34, p.size * 0.96, p.size * 0.68)
        }
        ctx.restore()
      }

      if (alive) {
        rafId = requestAnimationFrame(tick)
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [isRevealed])

  // Live countdown interval
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeRemaining())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  // Initialize gold metallic scratch foil using layout offsetWidth/offsetHeight
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const drawFoil = () => {
      if (foilDrawnRef.current) return
      const width = canvas.offsetWidth
      const height = canvas.offsetHeight
      if (!width || !height) return

      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)

      const ctx = canvas.getContext('2d')
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      // Brushed champagne-gold metallic gradient
      const grad = ctx.createLinearGradient(0, 0, width, height)
      grad.addColorStop(0, '#e5cb8d')
      grad.addColorStop(0.35, '#f4e3b5')
      grad.addColorStop(0.65, '#d5b368')
      grad.addColorStop(1, '#ebd49b')
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, width, height)

      // Subtle shimmer diagonal lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.24)'
      ctx.lineWidth = 1
      for (let i = -height; i < width + height; i += 10) {
        ctx.beginPath()
        ctx.moveTo(i, 0)
        ctx.lineTo(i + height * 0.6, height)
        ctx.stroke()
      }

      // Prompt text on the scratch foil
      ctx.fillStyle = '#781f35'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.font = `600 ${Math.max(11, width * 0.044)}px "Lora", serif`
      ctx.fillText('SCRATCH TO REVEAL', width / 2, height / 2)

      foilDrawnRef.current = true
    }

    drawFoil()
    const observer = new ResizeObserver(() => {
      if (!foilDrawnRef.current) drawFoil()
    })
    observer.observe(canvas)
    return () => observer.disconnect()
  }, [])

  const getLocalCoords = (e) => {
    const canvas = canvasRef.current
    const rect = canvas.getBoundingClientRect()
    const scaleX = canvas.offsetWidth / (rect.width || 1)
    const scaleY = canvas.offsetHeight / (rect.height || 1)
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
      width: canvas.offsetWidth,
    }
  }

  const scratchAt = (x, y, width) => {
    const canvas = canvasRef.current
    if (!canvas || isRevealed) return
    const ctx = canvas.getContext('2d')
    const radius = Math.max(18, width * 0.095)

    ctx.save()
    ctx.globalCompositeOperation = 'destination-out'
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.lineWidth = radius * 2

    if (lastPointRef.current) {
      ctx.beginPath()
      ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y)
      ctx.lineTo(x, y)
      ctx.stroke()
    } else {
      ctx.beginPath()
      ctx.arc(x, y, radius, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.restore()

    lastPointRef.current = { x, y }
    strokeCountRef.current += 1

    // Check scratched percentage periodically
    if (strokeCountRef.current % 8 === 0) {
      const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data
      let transparent = 0
      const step = 16
      const totalSampled = Math.floor(pixels.length / (4 * step))
      for (let i = 3; i < pixels.length; i += 4 * step) {
        if (pixels[i] < 128) transparent += 1
      }
      if (totalSampled > 0 && transparent / totalSampled > 0.32) {
        setIsRevealed(true)
      }
    }
  }

  const handlePointerDown = (e) => {
    if (isRevealed) return
    e.stopPropagation()
    e.currentTarget.setPointerCapture?.(e.pointerId)
    isDrawingRef.current = true
    lastPointRef.current = null
    const { x, y, width } = getLocalCoords(e)
    scratchAt(x, y, width)
  }

  const handlePointerMove = (e) => {
    if (!isDrawingRef.current || isRevealed) return
    e.stopPropagation()
    const { x, y, width } = getLocalCoords(e)
    scratchAt(x, y, width)
  }

  const handlePointerUp = (e) => {
    isDrawingRef.current = false
    lastPointRef.current = null
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
  }

  const countdownItems = [
    { label: 'DAYS', value: timeLeft.days },
    { label: 'HOURS', value: timeLeft.hours },
    { label: 'MINUTES', value: timeLeft.minutes },
    { label: 'SECONDS', value: timeLeft.seconds },
  ]

  return (
    <section
      ref={sectionRef}
      className="relative z-20 w-full bg-[#faf2e1]"
      style={{ containerType: 'inline-size' }}
    >
      {/* Real-Physics Party-Bomb Confetti Canvas (extends above & below card so arcs never clip) */}
      <canvas
        ref={confettiCanvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute -top-[70cqw] -bottom-[40cqw] left-0 right-0 z-50 w-full h-[calc(100%+110cqw)]"
      />
      {/* Minimal Feathered Blend Over Top Seam (Artboard 1 -> SaveTheDate) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[5cqw] left-0 right-0 h-[5.2cqw] bg-gradient-to-b from-transparent to-[#faf2e1]"
      />

      {/* Minimal Feathered Blend Over Bottom Seam (SaveTheDate -> Artboard 2) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[5cqw] left-0 right-0 h-[5.2cqw] bg-gradient-to-b from-[#faf2e1] to-transparent"
      />

      {/* Falling Petals & Flower Shower */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {PETALS.map((p) => (
          <motion.div
            key={p.id}
            initial={{ y: '-12%', x: 0, rotate: 0, opacity: 0 }}
            animate={{
              y: ['0%', '112%'],
              x: [0, p.sway, -p.sway * 0.6, p.sway * 0.4],
              rotate: [0, p.rotate],
              opacity: [0, 0.9, 0.9, 0],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
            style={{
              position: 'absolute',
              top: '-6%',
              left: p.left,
              width: p.size,
              height: p.size,
            }}
          >
            <PetalGraphic type={p.type} color={p.color} />
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 mx-auto flex w-full flex-col items-center py-[11cqw] px-[6cqw] text-center">
        {/* Top Small Floral Divider Ornament */}
        <Reveal direction="down" delay={0.08}>
          <span className="mb-[5cqw] inline-block text-[4.5cqw] text-[#c79d4b] select-none">
            ✿
          </span>
        </Reveal>

        {/* Scratch Card */}
        <Reveal direction="scale" delay={0.18} className="relative w-[88%]">
          <motion.div
            animate={
              isRevealed
                ? {
                    scale: [1, 1.035, 1],
                    boxShadow: [
                      '0 6px 22px rgba(160,125,60,0.1)',
                      '0 10px 34px rgba(217,185,102,0.45)',
                      '0 6px 22px rgba(160,125,60,0.14)',
                    ],
                  }
                : { scale: 1 }
            }
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-[4cqw] border border-[#d9bf82] bg-[#fcf7ec] px-[3cqw] py-[6.5cqw] shadow-[0_6px_22px_rgba(160,125,60,0.1)]"
          >
            {/* Underlying Date Content */}
            <p
              className="uppercase tracking-[0.22em] text-[#6b7a4b]"
              style={{
                fontFamily: "'Lora', serif",
                fontSize: '3.2cqw',
                fontWeight: 600,
              }}
            >
              SAVE THE DATE
            </p>
            <p
              className="mt-[1.4cqw] whitespace-nowrap text-[#8d1c3c] leading-none"
              style={{
                fontFamily: "'Pinyon Script', cursive",
                fontSize: '8.2cqw',
                fontWeight: 400,
              }}
            >
              28th January 2027
            </p>

            {/* Subtle Golden Shimmer Sweep on Reveal */}
            <AnimatePresence>
              {isRevealed && (
                <motion.div
                  aria-hidden="true"
                  initial={{ x: '-120%', opacity: 0.7 }}
                  animate={{ x: '140%', opacity: 0 }}
                  transition={{ duration: 1.1, ease: 'easeOut' }}
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-[#fde68a]/45 to-transparent"
                />
              )}
            </AnimatePresence>

            {/* Interactive Scratch Foil Overlay */}
            <canvas
              ref={canvasRef}
              data-lenis-prevent
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className={`absolute inset-0 z-20 h-full w-full touch-none select-none cursor-grab active:cursor-grabbing transition-opacity duration-700 ${
                isRevealed ? 'pointer-events-none opacity-0' : 'opacity-100'
              }`}
            />
          </motion.div>
        </Reveal>

        {/* Live Countdown Boxes */}
        <div className="mt-[8cqw] grid w-[88%] grid-cols-4 gap-[2.8cqw]">
          {countdownItems.map((item, idx) => (
            <Reveal
              key={item.label}
              direction={idx < 2 ? 'left' : 'right'}
              delay={0.28 + idx * 0.08}
              className="flex flex-col items-center"
            >
              <div className="flex aspect-square w-full items-center justify-center rounded-[3.5cqw] border border-[#d9bf82] bg-[#fcf7ec] shadow-[0_4px_14px_rgba(160,125,60,0.08)]">
                <span
                  className="text-[#8d1c3c] leading-none"
                  style={{
                    fontFamily: "'Lora', serif",
                    fontSize: '6.8cqw',
                    fontWeight: 500,
                  }}
                >
                  {item.value}
                </span>
              </div>
              <span
                className="mt-[2.2cqw] uppercase tracking-[0.14em] text-[#6b7a4b]"
                style={{
                  fontFamily: "'Lora', serif",
                  fontSize: '2.45cqw',
                  fontWeight: 600,
                }}
              >
                {item.label}
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
