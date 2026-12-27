import artboard7 from '../assets/Artboard 7.webp'
import Reveal from './Reveal'

const DAY_TWO_EVENTS = [
  { title: 'Mehandi', dateDay: '27', dateRest: 'JAN 2027', time: '1:15 PM' },
  { title: 'Chaak', dateDay: '27', dateRest: 'JAN 2027', time: '4:15 PM' },
  { title: 'Nikasi', dateDay: '27', dateRest: 'JAN 2027', time: '7:15 PM' },
]

/**
 * Section 7 — Mehandi, Chaak & Nikasi (Artboard 7)
 * Uses container-type: inline-size so all overlay positions and font sizes
 * scale proportionally with the 9:16 Artboard 7 background.
 */
export default function EventsDayTwoSection() {
  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ containerType: 'inline-size' }}
    >
      {/* Full-bleed Artboard 7 Background */}
      <img
        src={artboard7}
        alt=""
        className="block w-full h-auto select-none"
        draggable={false}
      />

      {/* Positioned Overlay Content */}
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center text-center">
        <div className="absolute top-[16.5%] flex w-[66%] flex-col items-center gap-[6.2cqw]">
          {DAY_TWO_EVENTS.map((event, index) => {
            const baseDelay = 0.08 + index * 0.16
            return (
              <div key={event.title} className="flex w-full flex-col items-center">
                <Reveal direction="down" delay={baseDelay}>
                  <h2
                    className="text-[#515c34] leading-none whitespace-nowrap"
                    style={{
                      fontFamily: "'Pinyon Script', cursive",
                      fontSize: '9.6cqw',
                      fontWeight: 400,
                    }}
                  >
                    {event.title}
                  </h2>
                </Reveal>

                <div
                  className="mt-[1.4cqw] grid w-full grid-cols-2 gap-x-[4cqw] text-[#3d3936] tracking-[0.04em]"
                  style={{ fontFamily: "'Lora', serif", fontSize: '3.2cqw' }}
                >
                  <Reveal
                    direction="left"
                    delay={baseDelay + 0.08}
                    className="flex flex-col items-center leading-[1.35]"
                  >
                    <span className="font-semibold">DATE:</span>
                    <span className="font-semibold whitespace-nowrap">
                      {event.dateDay}
                      <sup className="text-[1.9cqw] font-semibold">TH</sup> {event.dateRest}
                    </span>
                  </Reveal>

                  <Reveal
                    direction="right"
                    delay={baseDelay + 0.08}
                    className="flex flex-col items-center leading-[1.35]"
                  >
                    <span className="font-semibold">TIME:</span>
                    <span className="font-semibold whitespace-nowrap">{event.time}</span>
                  </Reveal>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
