import artboard6 from '../assets/Artboard 6.webp'
import Reveal from './Reveal'

/**
 * Section 6 — Haldi (Artboard 6)
 * Uses container-type: inline-size so all overlay positions and font sizes
 * scale proportionally with the 9:16 Artboard 6 background.
 */
export default function HaldiSection() {
  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ containerType: 'inline-size' }}
    >
      {/* Full-bleed Artboard 6 Background */}
      <img
        src={artboard6}
        alt=""
        className="block w-full h-auto select-none"
        draggable={false}
      />

      {/* Positioned Overlay Content */}
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center text-center">
        {/* Title */}
        <Reveal direction="down" delay={0.1} className="absolute top-[14.5%]">
          <h2
            className="text-[#77263e] leading-none whitespace-nowrap"
            style={{
              fontFamily: "'Pinyon Script', cursive",
              fontSize: '10.6cqw',
              fontWeight: 400,
            }}
          >
            Haldi
          </h2>
        </Reveal>

        {/* Tagline */}
        <Reveal direction="left" delay={0.22} className="absolute top-[24%] w-[76%]">
          <p
            className="italic text-[#0e2c59] leading-[1.35]"
            style={{
              fontFamily: "'Lora', serif",
              fontSize: '3cqw',
              fontWeight: 500,
            }}
          >
            Come immerse in the vibrant colorful hues
            <br />
            to celebrate a new beginning with a
            <br />
            pinch of Haldi and music
          </p>
        </Reveal>

        {/* Date & Time */}
        <Reveal
          direction="right"
          delay={0.34}
          className="absolute top-[33.6%] flex w-[80%] flex-col items-center text-[#781f35] uppercase tracking-[0.04em]"
          style={{ fontFamily: "'Lora', serif" }}
        >
          <p className="font-bold leading-[1.3]" style={{ fontSize: '4.15cqw' }}>
            25<sup className="text-[2.4cqw] font-bold">TH</sup> JANUARY 2027
          </p>
          <p className="mt-[0.4cqw] font-bold leading-[1.3]" style={{ fontSize: '3.95cqw' }}>
            11:15 AM
          </p>
        </Reveal>
      </div>
    </section>
  )
}
