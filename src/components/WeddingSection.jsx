import artboard8 from '../assets/Artboard 8.webp'
import dividerImg from '../assets/divider.webp'
import Reveal from './Reveal'

/**
 * Section 8 — Wedding (Artboard 8)
 * Uses container-type: inline-size so all overlay positions and font sizes
 * scale proportionally with the 9:16 Artboard 8 background.
 */
export default function WeddingSection() {
  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ containerType: 'inline-size' }}
    >
      {/* Full-bleed Artboard 8 Background */}
      <img
        src={artboard8}
        alt=""
        className="block w-full h-auto select-none"
        draggable={false}
      />

      {/* Positioned Overlay Content */}
      <div className="pointer-events-none absolute inset-0 flex translate-y-[2px] flex-col items-center text-center">
        {/* Title */}
        <Reveal direction="down" delay={0.1} className="absolute top-[27%]">
          <h2
            className="text-[#e6bf64] leading-none whitespace-nowrap"
            style={{
              fontFamily: "'Pinyon Script', cursive",
              fontSize: '10.8cqw',
              fontWeight: 400,
            }}
          >
            Wedding
          </h2>
        </Reveal>

        {/* Tagline */}
        <Reveal direction="left" delay={0.22} className="absolute top-[34.2%] w-[78%]">
          <p
            className="italic text-white/95 leading-[1.3]"
            style={{
              fontFamily: "'Lora', serif",
              fontSize: '3cqw',
              fontWeight: 500,
            }}
          >
            We request the honour of your presence
            <br />
            to bless the beloved couple
          </p>
        </Reveal>

        {/* Date & Time */}
        <Reveal
          direction="right"
          delay={0.32}
          className="absolute top-[40.8%] flex w-[80%] flex-col items-center text-white uppercase tracking-[0.04em]"
          style={{ fontFamily: "'Lora', serif" }}
        >
          <p className="font-bold leading-[1.2]" style={{ fontSize: '4.15cqw' }}>
            28<sup className="text-[2.4cqw] font-bold">TH</sup> JANUARY 2027
          </p>
          <p className="mt-[0.2cqw] font-bold leading-[1.2]" style={{ fontSize: '3.85cqw' }}>
            MIDNIGHT
          </p>
        </Reveal>

        {/* Venue Framed Between 2 Gold Dividers */}
        <div className="absolute top-[48.2%] flex w-[68%] flex-col items-center">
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
              className="py-[0.6cqw] font-semibold uppercase tracking-[0.04em] text-white leading-[1.28]"
              style={{
                fontFamily: "'Lora', serif",
                fontSize: '3cqw',
              }}
            >
              MANNAT RESORT,
              <br />
              VPO BAWDI, NH-8, PAOTA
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
