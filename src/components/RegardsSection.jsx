import artboard9 from '../assets/Artboard 9.webp'
import dividerImg from '../assets/divider.webp'
import Reveal from './Reveal'

const SLATE_DIVIDER_FILTER =
  'brightness(0) saturate(100%) invert(26%) sepia(14%) saturate(750%) hue-rotate(150deg) brightness(92%) contrast(90%)'

/**
 * Section 9 — Regards & Closing (Artboard 9)
 * Uses container-type: inline-size so all overlay positions and font sizes
 * scale proportionally with the 9:16 Artboard 9 background.
 */
export default function RegardsSection() {
  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ containerType: 'inline-size' }}
    >
      {/* Full-bleed Artboard 9 Background */}
      <img
        src={artboard9}
        alt=""
        className="block w-full h-auto select-none"
        draggable={false}
      />

      {/* Positioned Overlay Content */}
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center text-center">
        {/* Top Message */}
        <Reveal direction="down" delay={0.1} className="absolute top-[26%] w-[72%]">
          <p
            className="font-semibold text-[#3b4b52] leading-[1.28]"
            style={{
              fontFamily: "'Lora', serif",
              fontSize: '3.85cqw',
            }}
          >
            Your presence &amp; blessings
            <br />
            will make this occasion
            <br />
            special for us.
          </p>
        </Reveal>

        {/* Regards + Downward Slate Divider */}
        <div className="absolute top-[41.5%] flex w-[68%] flex-col items-center">
          <Reveal direction="scale" delay={0.24} className="relative z-10">
            <h2
              className="text-[#9c1458] leading-none whitespace-nowrap"
              style={{
                fontFamily: "'Pinyon Script', cursive",
                fontSize: '10.2cqw',
                fontWeight: 400,
              }}
            >
              Regards
            </h2>
          </Reveal>
          <Reveal direction="left" delay={0.32} className="flex w-full justify-center">
            <img
              src={dividerImg}
              alt=""
              className="w-[56%] h-auto object-contain -scale-y-100 -my-[7.5cqw] select-none"
              style={{ filter: SLATE_DIVIDER_FILTER }}
              draggable={false}
            />
          </Reveal>
        </div>

        {/* Elders / Hosts */}
        <Reveal direction="right" delay={0.42} className="absolute top-[58%] w-[76%]">
          <p
            className="font-semibold text-[#3b4b52] leading-[1.3]"
            style={{
              fontFamily: "'Lora', serif",
              fontSize: '3.6cqw',
            }}
          >
            Shri. Radheshyam,
            <br />
            Shri. Rajendra Prasad,
            <br />
            Shri. Pawan Kumar Jangid
          </p>
        </Reveal>

        {/* Wedding Venue Location Button */}
        <Reveal
          direction="up"
          delay={0.48}
          className="pointer-events-auto absolute bottom-[21%] flex justify-center"
        >
          <a
            href="https://www.google.com/maps/place/Mannat+Restaurant+%26+Resort/@27.5623416,76.0755104,772m/data=!3m2!1e3!4b1!4m9!3m8!1s0x396d15105e752a31:0x732670d4d150027d!5m2!4m1!1i2!8m2!3d27.5623416!4d76.0755104!16s%2Fg%2F11ll40ppsl?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-[1.8cqw] rounded-full border border-[#d4b06a] bg-[#fcf7ec]/90 px-[4.6cqw] py-[1.8cqw] text-[#3b4b52] shadow-[0_6px_18px_rgba(120,90,45,0.16)] ring-1 ring-white/60 backdrop-blur-sm transition-transform duration-200 hover:scale-105 active:scale-95"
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

        {/* Footer Credit */}
        <Reveal direction="up" delay={0.54} className="absolute bottom-[11.2%] w-[70%]">
          <p
            className="font-semibold text-[#781f35] tracking-[0.02em]"
            style={{
              fontFamily: "'Lora', serif",
              fontSize: '2.4cqw',
            }}
          >
            GFX Design | Mob. 8740898611
          </p>
        </Reveal>
      </div>
    </section>
  )
}
