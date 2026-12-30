import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import IphoneMockup from './components/IphoneMockup'
import SmoothScroll from './components/SmoothScroll'
import BaseCanvas from './components/BaseCanvas'
import OpeningScreen from './components/OpeningScreen'
import FlowerShower from './components/FlowerShower'
import HomeSection from './components/HomeSection'
import SaveTheDateSection from './components/SaveTheDateSection'
import CoupleSection from './components/CoupleSection'
import EventsDayOneSection from './components/EventsDayOneSection'
import EngagementSection from './components/EngagementSection'
import SangeetSection from './components/SangeetSection'
import HaldiSection from './components/HaldiSection'
import EventsDayTwoSection from './components/EventsDayTwoSection'
import WeddingSection from './components/WeddingSection'
import RegardsSection from './components/RegardsSection'
import AudioToggle from './components/AudioToggle'
import bgSong from './assets/WhatsApp Audio 2026-12-28 at 11.36.16 AM.mpeg'

const DESKTOP_MEDIA_QUERY = '(min-width: 768px)'

function FramedPage({ children }) {
  return (
    <div className="bg-[#faf2e1] px-[3.5%] py-[2.5%]">
      <div className="overflow-hidden rounded-[18px] shadow-[0_6px_22px_rgba(120,90,45,0.12)]">
        {children}
      </div>
    </div>
  )
}

function InviteSections() {
  return (
    <>
      <HomeSection />
      <SaveTheDateSection />
      <FramedPage>
        <CoupleSection />
      </FramedPage>
      <FramedPage>
        <EventsDayOneSection />
      </FramedPage>
      <FramedPage>
        <EngagementSection />
      </FramedPage>
      <FramedPage>
        <SangeetSection />
      </FramedPage>
      <FramedPage>
        <HaldiSection />
      </FramedPage>
      <FramedPage>
        <EventsDayTwoSection />
      </FramedPage>
      <FramedPage>
        <WeddingSection />
      </FramedPage>
      <RegardsSection />
    </>
  )
}

export default function App() {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia(DESKTOP_MEDIA_QUERY).matches
      : false
  )
  const [hasEntered, setHasEntered] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const userPausedRef = useRef(false)
  const audioRef = useRef(null)
  const mockupScrollRef = useRef(null)

  useEffect(() => {
    const mediaQuery = window.matchMedia(DESKTOP_MEDIA_QUERY)
    const handleChange = (event) => setIsDesktop(event.matches)

    setIsDesktop(mediaQuery.matches)
    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  // Autoplay background song on load, retry on canplay, and fallback to first user gesture
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    audio.volume = 0.65

    const tryPlay = () => {
      if (userPausedRef.current || !audio.paused) return
      const playPromise = audio.play()
      if (playPromise !== undefined) {
        playPromise
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false))
      }
    }

    tryPlay()
    audio.addEventListener('canplay', tryPlay, { once: true })

    const handleFirstGesture = () => {
      if (userPausedRef.current) return
      if (audio.paused) {
        tryPlay()
      }
    }

    const gestureEvents = [
      'pointerdown',
      'pointerup',
      'click',
      'touchstart',
      'touchend',
      'keydown',
      'wheel',
    ]
    gestureEvents.forEach((evt) =>
      window.addEventListener(evt, handleFirstGesture, { passive: true, capture: true })
    )

    return () => {
      audio.removeEventListener('canplay', tryPlay)
      gestureEvents.forEach((evt) =>
        window.removeEventListener(evt, handleFirstGesture, { capture: true })
      )
    }
  }, [])

  const handleEnter = useCallback(() => {
    setHasEntered(true)
    const audio = audioRef.current
    if (audio && audio.paused && !userPausedRef.current) {
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false))
    }
  }, [])

  const toggleAudio = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return

    if (audio.paused) {
      userPausedRef.current = false
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false))
    } else {
      userPausedRef.current = true
      audio.pause()
      setIsPlaying(false)
    }
  }, [])

  return (
    <>
      <audio
        ref={audioRef}
        src={bgSong}
        autoPlay
        loop
        preload="auto"
        playsInline
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      {isDesktop ? (
        // Desktop View (>= 768px): centered 3D iPhone mockup with scoped Lenis scroll
        <div className="desktop-viewport-container">
          <IphoneMockup
            ref={mockupScrollRef}
            overlay={
              <>
                {hasEntered && <FlowerShower isDesktop />}
                <AudioToggle
                  isPlaying={isPlaying}
                  onToggle={toggleAudio}
                  className="absolute top-[14px] right-[14px] z-[998]"
                />
                <AnimatePresence>
                  {!hasEntered && (
                    <OpeningScreen isDesktop onEnter={handleEnter} />
                  )}
                </AnimatePresence>
              </>
            }
          >
            <SmoothScroll wrapperRef={mockupScrollRef}>
              <BaseCanvas>
                <InviteSections />
              </BaseCanvas>
            </SmoothScroll>
          </IphoneMockup>
        </div>
      ) : (
        // Mobile View (< 768px): 100% clean native fullscreen with global Lenis scroll (no mockup)
        <>
          {hasEntered && <FlowerShower />}
          <AudioToggle
            isPlaying={isPlaying}
            onToggle={toggleAudio}
            className="fixed top-[max(14px,env(safe-area-inset-top))] right-[14px] z-[60]"
          />
          <AnimatePresence>
            {!hasEntered && <OpeningScreen onEnter={handleEnter} />}
          </AnimatePresence>
          <SmoothScroll>
            <BaseCanvas>
              <InviteSections />
            </BaseCanvas>
          </SmoothScroll>
        </>
      )}
    </>
  )
}
