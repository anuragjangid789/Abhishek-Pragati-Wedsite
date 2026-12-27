import artboard1 from '../assets/Artboard 1.webp'
import ganeshaLogo from '../assets/ganesha logo.png'
import apLogo from '../assets/ap logo.png'
import dividerImg from '../assets/divider.webp'
import Reveal from './Reveal'

/**
 * Home Page (Section 1)
 * Uses container-type: inline-size so all overlay positions and font sizes
 * scale proportionally with the 9:16 Artboard 1 background on both mobile and desktop mockup.
 */
export default function HomeSection() {
  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ containerType: 'inline-size' }}
    >
      {/* Full-bleed Artboard 1 Background */}
      <img
        src={artboard1}
        alt=""
        className="block w-full h-auto select-none"
        draggable={false}
      />

      {/* Positioned Overlay Content */}
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center text-center">
        {/* Ganesha Emblem */}
        <Reveal
          direction="down"
          delay={0.1}
          className="absolute top-[10%] flex w-[13%] justify-center"
        >
          <img
            src={ganeshaLogo}
            alt="Lord Ganesha"
            className="w-full h-auto object-contain select-none"
            draggable={false}
          />
        </Reveal>

        {/* Sanskrit Shloka */}
        <Reveal
          direction="up"
          delay={0.22}
          className="absolute top-[19.8%] w-[78%]"
        >
          <p
            className="leading-[1.42] tracking-[0.01em] text-[#781f35]"
            style={{
              fontFamily: "'Noto Serif Devanagari', serif",
              fontSize: '2.95cqw',
              fontWeight: 700,
            }}
          >
            वक्रतुंड महाकाय सूर्यकोटि समप्रभः
            <br />
            निर्विघ्नं कुरुमेदेव सर्वकार्येषु सर्वदा
          </p>
        </Reveal>

        {/* Central AP + Shiva-Parvati Crest Logo */}
        <Reveal
          direction="scale"
          delay={0.34}
          className="absolute top-[25%] flex w-[41%] justify-center"
        >
          <img
            src={apLogo}
            alt="Abhishek & Pragati Crest"
            className="w-full h-auto object-contain select-none"
            draggable={false}
          />
        </Reveal>

        {/* Family Name Framed Tightly Between 2 Dividers */}
        <div className="absolute top-[49.5%] flex w-[68%] flex-col items-center">
          <Reveal direction="left" delay={0.46} className="flex w-full justify-center">
            <img
              src={dividerImg}
              alt=""
              className="w-[64%] h-auto object-contain -my-[9.5cqw] select-none"
              draggable={false}
            />
          </Reveal>
          <Reveal direction="up" delay={0.5} className="relative z-10">
            <h1
              className="py-[1cqw] text-[#781f35] leading-none whitespace-nowrap"
              style={{
                fontFamily: "'Pinyon Script', cursive",
                fontSize: '5.3cqw',
                fontWeight: 400,
              }}
            >
              Dhanerwa Family
            </h1>
          </Reveal>
          <Reveal direction="right" delay={0.46} className="flex w-full justify-center">
            <img
              src={dividerImg}
              alt=""
              className="w-[64%] h-auto object-contain -scale-y-100 -my-[9.5cqw] select-none"
              draggable={false}
            />
          </Reveal>
        </div>

        {/* Invitation Copy */}
        <Reveal
          direction="up"
          delay={0.62}
          className="absolute top-[61.5%] flex w-[76%] flex-col items-center text-[#3b4b52]"
        >
          <p
            className="tracking-[0.02em]"
            style={{
              fontFamily: "'Lora', serif",
              fontSize: '3.15cqw',
              fontWeight: 600,
            }}
          >
            Cordially Invites You For
          </p>
          <p
            className="mt-[0.4cqw] leading-tight"
            style={{
              fontFamily: "'Alex Brush', cursive",
              fontSize: '4.9cqw',
              fontWeight: 400,
            }}
          >
            Wedding Ceremony
          </p>
        </Reveal>
      </div>
    </section>
  )
}
