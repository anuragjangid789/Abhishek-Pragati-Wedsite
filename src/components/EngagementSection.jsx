import artboard4 from '../assets/Artboard 4.webp'
import dividerImg from '../assets/divider.webp'
import Reveal from './Reveal'

const MAGENTA_DIVIDER_FILTER =
  'brightness(0) saturate(100%) invert(18%) sepia(85%) saturate(3800%) hue-rotate(318deg) brightness(82%) contrast(96%)'

/**
 * Section 4 — Engagement (Artboard 4)
 * Uses container-type: inline-size so all overlay positions and font sizes
 * scale proportionally with the 9:16 Artboard 4 background.
 */
export default function EngagementSection() {
  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ containerType: 'inline-size' }}
    >
      {/* Full-bleed Artboard 4 Background */}
      <img
        src={artboard4}
        alt=""
        className="block w-full h-auto select-none"
        draggable={false}
      />

      {/* Positioned Overlay Content */}
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center text-center">
        {/* Title */}
        <Reveal direction="down" delay={0.1} className="absolute top-[23.2%]">
          <h2
            className="text-[#9c1458] leading-none whitespace-nowrap"
            style={{
              fontFamily: "'Pinyon Script', cursive",
              fontSize: '10.6cqw',
              fontWeight: 400,
            }}
          >
            Engagement
          </h2>
        </Reveal>

        {/* Date & Time Row */}
        <div
          className="absolute top-[31.2%] grid w-[66%] grid-cols-2 gap-x-[4cqw] text-[#3d3936] tracking-[0.04em]"
          style={{ fontFamily: "'Lora', serif", fontSize: '3.2cqw' }}
        >
          <Reveal
            direction="left"
            delay={0.22}
            className="flex flex-col items-center leading-[1.35]"
          >
            <span className="font-semibold">DATE:</span>
            <span className="font-semibold whitespace-nowrap">
              24<sup className="text-[1.9cqw] font-semibold">TH</sup> JAN 2027
            </span>
          </Reveal>

          <Reveal
            direction="right"
            delay={0.22}
            className="flex flex-col items-center leading-[1.35]"
          >
            <span className="font-semibold">TIME:</span>
            <span className="font-semibold whitespace-nowrap">4:15 PM</span>
          </Reveal>
        </div>

        {/* Venue Framed Between 2 Magenta-Tinted Dividers */}
        <div className="absolute top-[39.2%] flex w-[68%] flex-col items-center">
          <Reveal direction="left" delay={0.35} className="flex w-full justify-center">
            <img
              src={dividerImg}
              alt=""
              className="w-[54%] h-auto object-contain -my-[8.2cqw] select-none"
              style={{ filter: MAGENTA_DIVIDER_FILTER }}
              draggable={false}
            />
          </Reveal>
          <Reveal direction="up" delay={0.42} className="relative z-10">
            <p
              className="py-[0.8cqw] font-semibold uppercase tracking-[0.03em] text-[#3d3936] leading-[1.38]"
              style={{
                fontFamily: "'Lora', serif",
                fontSize: '2.85cqw',
              }}
            >
              AURA RESORT,
              <br />
              KHETRI ROAD, NEEM KA THANA
            </p>
          </Reveal>
          <Reveal direction="right" delay={0.35} className="flex w-full justify-center">
            <img
              src={dividerImg}
              alt=""
              className="w-[54%] h-auto object-contain -scale-y-100 -my-[8.2cqw] select-none"
              style={{ filter: MAGENTA_DIVIDER_FILTER }}
              draggable={false}
            />
          </Reveal>
        </div>

        {/* Location Button */}
        <Reveal
          direction="up"
          delay={0.5}
          className="pointer-events-auto absolute bottom-[6%] flex justify-center"
        >
          <a
            href="https://maps.app.goo.gl/p5S337JsvEFZrpXf6?g_st=iw"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-[1.8cqw] rounded-full border border-[#d9b872] bg-[#fdf4f7]/85 px-[4.6cqw] py-[1.8cqw] text-[#8d1c52] shadow-[0_6px_20px_rgba(180,130,90,0.22)] ring-1 ring-white/60 backdrop-blur-md transition-transform duration-200 hover:scale-105 active:scale-95"
            style={{
              fontFamily: "'Lora', serif",
              fontSize: '2.85cqw',
              fontWeight: 600,
              letterSpacing: '0.07em',
            }}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-[3.3cqw] w-[3.3cqw] text-[#9c1458]"
            >
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>VIEW LOCATION</span>
          </a>
        </Reveal>
      </div>
    </section>
  )
}
