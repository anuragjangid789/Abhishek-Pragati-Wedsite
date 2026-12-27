import artboard2 from '../assets/Artboard 2.webp'
import Reveal from './Reveal'

/**
 * Section 2 — Blessings & Couple Introduction (Artboard 2)
 * Uses container-type: inline-size so all overlay positions and font sizes
 * scale proportionally with the 9:16 Artboard 2 background.
 */
export default function CoupleSection() {
  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ containerType: 'inline-size' }}
    >
      {/* Full-bleed Artboard 2 Background */}
      <img
        src={artboard2}
        alt=""
        className="block w-full h-auto select-none"
        draggable={false}
      />

      {/* Positioned Overlay Content */}
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center text-center">
        {/* Divine Blessing & Grandparents */}
        <Reveal
          direction="down"
          delay={0.1}
          className="absolute top-[16.8%] flex w-[74%] flex-col items-center text-[#781f35]"
          style={{ fontFamily: "'Lora', serif" }}
        >
          <p className="font-semibold leading-[1.35]" style={{ fontSize: '2.85cqw' }}>
            With the Divine Blessing of
          </p>
          <p className="font-bold leading-[1.3] text-[#535f60]" style={{ fontSize: '3.45cqw' }}>
            Lt. Smt. Bhagwani Devi &amp;
            <br />
            Lt. Shri. Ramnarayan Ji Jangid
          </p>
          <p
            className="mt-[0.5cqw] font-semibold leading-[1.35]"
            style={{ fontSize: '2.95cqw' }}
          >
            we graciously invite you
            <br />
            to join the wedding ceremony
            <br />
            of their grandson
          </p>
        </Reveal>

        {/* Groom Name */}
        <Reveal direction="left" delay={0.25} className="absolute top-[33%]">
          <h2
            className="text-[#781f35] leading-none whitespace-nowrap"
            style={{
              fontFamily: "'Pinyon Script', cursive",
              fontSize: '12.5cqw',
              fontWeight: 400,
            }}
          >
            Abhishek
          </h2>
        </Reveal>

        {/* Groom's Parents */}
        <Reveal
          direction="right"
          delay={0.35}
          className="absolute top-[43.4%] w-[82%]"
        >
          <p
            className="font-semibold text-[#3d3936] leading-snug"
            style={{
              fontFamily: "'Lora', serif",
              fontSize: '3.35cqw',
            }}
          >
            S/o Smt. Dropati &amp; Shri. Pawan Kumar Jangid
          </p>
        </Reveal>

        {/* Weds */}
        <Reveal direction="scale" delay={0.42} className="absolute top-[48.2%]">
          <p
            className="text-[#bfb5a8] leading-none"
            style={{
              fontFamily: "'Lora', serif",
              fontSize: '6.4cqw',
              fontWeight: 400,
            }}
          >
            Weds
          </p>
        </Reveal>

        {/* Bride Name */}
        <Reveal direction="right" delay={0.5} className="absolute top-[54.2%]">
          <h2
            className="text-[#781f35] leading-none whitespace-nowrap"
            style={{
              fontFamily: "'Pinyon Script', cursive",
              fontSize: '12.5cqw',
              fontWeight: 400,
            }}
          >
            Pragati
          </h2>
        </Reveal>

        {/* Bride's Parents */}
        <Reveal
          direction="left"
          delay={0.6}
          className="absolute top-[62.5%] w-[82%]"
        >
          <p
            className="font-semibold text-[#3d3936] leading-snug"
            style={{
              fontFamily: "'Lora', serif",
              fontSize: '3.35cqw',
            }}
          >
            D/o Smt. Santosh &amp; Shri. Ravi Ji Jangid
          </p>
        </Reveal>
      </div>
    </section>
  )
}
