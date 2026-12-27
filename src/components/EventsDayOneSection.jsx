import artboard3 from '../assets/Artboard 3.webp'
import Reveal from './Reveal'

const DAY_ONE_EVENTS = [
  { title: 'Bhaat', dateDay: '24', dateRest: 'JAN 2027', time: '1:15 PM' },
  { title: 'Tilak', dateDay: '24', dateRest: 'JAN 2027', time: '2:15 PM' },
  { title: 'Dinner', dateDay: '24', dateRest: 'JAN 2027', time: '6:15 PM' },
]

/**
 * Section 3 — Bhaat, Tilak & Dinner (Artboard 3)
 * Uses container-type: inline-size so all overlay positions and font sizes
 * scale proportionally with the 9:16 Artboard 3 background.
 */
export default function EventsDayOneSection() {
  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ containerType: 'inline-size' }}
    >
      {/* Full-bleed Artboard 3 Background */}
      <img
        src={artboard3}
        alt=""
        className="block w-full h-auto select-none"
        draggable={false}
      />

      {/* Positioned Overlay Content */}
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center text-center">
        <div className="absolute top-[13.5%] flex w-[66%] flex-col items-center gap-[3.6cqw]">
          {DAY_ONE_EVENTS.map((event, index) => {
            const baseDelay = 0.08 + index * 0.16
            return (
              <div key={event.title} className="flex w-full flex-col items-center">
                <Reveal direction="down" delay={baseDelay}>
                  <h2
                    className="text-[#781f35] leading-none whitespace-nowrap"
                    style={{
                      fontFamily: "'Pinyon Script', cursive",
                      fontSize: '9.4cqw',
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
