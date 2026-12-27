import artboard5 from '../assets/Artboard 5.webp'
import dividerImg from '../assets/divider.webp'
import Reveal from './Reveal'

/**
 * Section 5 — Sangeet (Artboard 5)
 * Uses container-type: inline-size so all overlay positions and font sizes
 * scale proportionally with the 9:16 Artboard 5 background.
 */
export default function SangeetSection() {
  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ containerType: 'inline-size' }}
    >
      {/* Full-bleed Artboard 5 Background */}
      <img
        src={artboard5}
        alt=""
        className="block w-full h-auto select-none"
        draggable={false}
      />

      {/* Positioned Overlay Content */}
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center text-center">
        {/* Title */}
        <Reveal direction="down" delay={0.1} className="absolute top-[16.2%]">
          <h2
            className="text-[#e6bf64] leading-none whitespace-nowrap"
            style={{
              fontFamily: "'Great Vibes', cursive",
              fontSize: '10.8cqw',
              fontWeight: 400,
            }}
          >
            Sangeet
          </h2>
        </Reveal>

        {/* Tagline */}
        <Reveal direction="left" delay={0.22} className="absolute top-[24.8%] w-[78%]">
          <p
            className="text-white/95 leading-[1.42]"
            style={{
              fontFamily: "'Lora', serif",
              fontSize: '3.05cqw',
              fontWeight: 500,
            }}
          >
            Gear up for some &quot;Glitz an Glam&apos; around
            <br />
            with joy in your heart, swirl sound
          </p>
        </Reveal>

        {/* Date & Time */}
        <Reveal
          direction="right"
          delay={0.32}
          className="absolute top-[33.2%] flex w-[80%] flex-col items-center text-white uppercase tracking-[0.04em]"
          style={{ fontFamily: "'Lora', serif" }}
        >
          <p className="font-bold leading-[1.3]" style={{ fontSize: '4.1cqw' }}>
            24<sup className="text-[2.4cqw] font-bold">TH</sup> JANUARY 2027
          </p>
          <p className="mt-[0.4cqw] font-bold leading-[1.3]" style={{ fontSize: '3.75cqw' }}>
            5:15 PM (ONWARDS)
          </p>
        </Reveal>

        {/* Venue Framed Between 2 Gold Dividers */}
        <div className="absolute top-[41.8%] flex w-[68%] flex-col items-center">
          <Reveal direction="left" delay={0.42} className="flex w-full justify-center">
            <img
              src={dividerImg}
              alt=""
              className="w-[54%] h-auto object-contain -my-[8.2cqw] select-none"
              draggable={false}
            />
          </Reveal>
          <Reveal direction="up" delay={0.48} className="relative z-10">
            <p
              className="py-[0.9cqw] font-semibold uppercase tracking-[0.04em] text-white leading-[1.4]"
              style={{
                fontFamily: "'Lora', serif",
                fontSize: '3cqw',
              }}
            >
              AURA RESORT,
              <br />
              KHETRI ROAD, NEEM KA THANA
            </p>
          </Reveal>
          <Reveal direction="right" delay={0.42} className="flex w-full justify-center">
            <img
              src={dividerImg}
              alt=""
              className="w-[54%] h-auto object-contain -scale-y-100 -my-[8.2cqw] select-none"
              draggable={false}
            />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
