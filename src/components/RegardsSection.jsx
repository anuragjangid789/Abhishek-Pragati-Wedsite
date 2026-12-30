import dividerImg from '../assets/divider.webp'
import Reveal from './Reveal'

const SLATE_DIVIDER_FILTER =
  'brightness(0) saturate(100%) invert(26%) sepia(14%) saturate(750%) hue-rotate(150deg) brightness(92%) contrast(90%)'

/**
 * Section 9 — Regards & Closing (Clean Cream Color Background Only)
 * Uses container-type: inline-size so all typography and buttons
 * scale proportionally on both mobile and desktop mockup.
 */
export default function RegardsSection() {
  return (
    <section
      className="relative w-full bg-[#faf2e1]"
      style={{ containerType: 'inline-size' }}
    >
      <div className="mx-auto flex w-full flex-col items-center px-[8cqw] py-[13cqw] text-center">
        {/* Top Message */}
        <Reveal direction="down" delay={0.1} className="w-[88%]">
          <p
            className="font-semibold text-[#3b4b52] leading-[1.3]"
            style={{
              fontFamily: "'Lora', serif",
              fontSize: '4.1cqw',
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
        <div className="mt-[6cqw] flex w-[76%] flex-col items-center">
          <Reveal direction="scale" delay={0.22} className="relative z-10">
            <h2
              className="text-[#9c1458] leading-none whitespace-nowrap"
              style={{
                fontFamily: "'Pinyon Script', cursive",
                fontSize: '11cqw',
                fontWeight: 400,
              }}
            >
              Regards
            </h2>
          </Reveal>
          <Reveal direction="left" delay={0.3} className="flex w-full justify-center">
            <img
              src={dividerImg}
              alt=""
              className="w-[58%] h-auto object-contain -scale-y-100 -my-[7.5cqw] select-none"
              style={{ filter: SLATE_DIVIDER_FILTER }}
              draggable={false}
            />
          </Reveal>
        </div>

        {/* Elders / Hosts */}
        <Reveal direction="right" delay={0.4} className="mt-[7cqw] w-[90%]">
          <p
            className="font-semibold text-[#3b4b52] leading-[1.32]"
            style={{
              fontFamily: "'Lora', serif",
              fontSize: '3.8cqw',
            }}
          >
            Shri. Radheshyam,
            <br />
            Shri. Rajendra Prasad,
            <br />
            Shri. Pawan Kumar Jangid
          </p>
        </Reveal>

        {/* Both Venue Location Buttons with Dates */}
        <Reveal
          direction="up"
          delay={0.48}
          className="mt-[7cqw] flex w-full flex-col items-center gap-[2.4cqw]"
        >
          <a
            href="https://maps.app.goo.gl/p5S337JsvEFZrpXf6?g_st=iw"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-[1.8cqw] rounded-full border border-[#d4b06a]/75 bg-[#fffdf8]/75 px-[5cqw] py-[1.8cqw] text-[#3b4b52] shadow-[0_4px_14px_rgba(120,90,45,0.1)] ring-1 ring-white/70 backdrop-blur-sm transition-transform duration-200 hover:scale-105 active:scale-95"
            style={{
              fontFamily: "'Lora', serif",
              fontSize: '2.7cqw',
              fontWeight: 600,
              letterSpacing: '0.05em',
            }}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-[3.2cqw] w-[3.2cqw] shrink-0 text-[#9c1458]"
            >
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span className="whitespace-nowrap">24TH JAN 2027 • AURA RESORT</span>
          </a>

          <a
            href="https://www.google.com/maps/place/Mannat+Restaurant+%26+Resort/@27.5623416,76.0755104,772m/data=!3m2!1e3!4b1!4m9!3m8!1s0x396d15105e752a31:0x732670d4d150027d!5m2!4m1!1i2!8m2!3d27.5623416!4d76.0755104!16s%2Fg%2F11ll40ppsl?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-[1.8cqw] rounded-full border border-[#d4b06a]/75 bg-[#fffdf8]/75 px-[5cqw] py-[1.8cqw] text-[#3b4b52] shadow-[0_4px_14px_rgba(120,90,45,0.1)] ring-1 ring-white/70 backdrop-blur-sm transition-transform duration-200 hover:scale-105 active:scale-95"
            style={{
              fontFamily: "'Lora', serif",
              fontSize: '2.7cqw',
              fontWeight: 600,
              letterSpacing: '0.05em',
            }}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-[3.2cqw] w-[3.2cqw] shrink-0 text-[#9c1458]"
            >
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span className="whitespace-nowrap">28TH JAN 2027 • MANNAT RESORT</span>
          </a>
        </Reveal>

        {/* Footer Credit */}
        <Reveal direction="up" delay={0.54} className="mt-[8cqw] w-full">
          <p
            className="font-semibold text-[#781f35] tracking-[0.02em]"
            style={{
              fontFamily: "'Lora', serif",
              fontSize: '2.5cqw',
            }}
          >
            GFX Design | Mob. 8740898611
          </p>
        </Reveal>
      </div>
    </section>
  )
}
