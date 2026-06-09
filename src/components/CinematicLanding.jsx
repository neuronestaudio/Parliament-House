import { useRef, useLayoutEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { initSmoothScroll } from '../lib/smoothScroll'
import FrameSequence from './FrameSequence'
import Chapter from './Chapter'
import ChapterIndicator from './ChapterIndicator'

// `at` = scroll progress (0–1) where the chapter sits at full opacity, tuned to
// the 781-frame timeline — so `at ≈ (targetFrame / 780) * SCRUB_END(0.92)`.
// Positions are chosen to land on clean beats and skip the blank-grid wipe
// (~f225) and the smoky dissolves (~f600–f660) between the rendered rooms.
//   exterior photoreal → blueprint elevation → chamber floor-plan → 3D wireframe
//   → rendered committee room → grand chamber → marble halls
const CHAPTERS = [
  {
    id: 0,
    align: 'left',
    kicker: '01 — The Idea',
    title: 'It starts as a single line',
    body: 'Before the flag and the forecourt, a nation’s house exists only as a drawing — one elevation brave enough to imagine where its voice will live.',
    at: 0.06,
  },
  {
    id: 1,
    align: 'right',
    kicker: '02 — The Blueprint',
    title: 'Drawn to the last dimension',
    body: 'Nothing is left to chance. Every span, every setback, every axis is measured twice — a democracy set down in clean, deliberate geometry.',
    at: 0.15,
  },
  {
    id: 2,
    align: 'left',
    kicker: '03 — The Detail',
    title: 'The argument in the margins',
    body: 'Look closer and the edges fill with figures. A building like this is decided in millimetres, long before a single stone is ever laid.',
    at: 0.23,
  },
  {
    id: 3,
    align: 'right',
    kicker: '04 — The Chamber',
    title: 'A circle, so no one sits above',
    body: 'Seen from overhead, the seats curve to face each other. The shape is the statement: every voice in the room is meant to meet another head-on.',
    at: 0.33,
  },
  {
    id: 4,
    align: 'left',
    kicker: '05 — From Plan to Place',
    title: 'The lines stand up into a room',
    body: 'Flat geometry lifts into walls, columns and a coffered ceiling — the quiet architecture of a space built to carry the weight of a decision.',
    at: 0.42,
  },
  {
    id: 5,
    align: 'right',
    kicker: '06 — The Table',
    title: 'Where it is actually decided',
    body: 'Polished timber, a ring of chairs, a microphone at every place. This is the unglamorous heart of governing — people, seated, working it out.',
    at: 0.52,
  },
  {
    id: 6,
    align: 'left',
    kicker: '07 — In Session',
    title: 'Built to hold disagreement',
    body: 'The room is shaped so opposing sides can look one another in the eye. Here, civility isn’t goodwill — it’s designed into the floor plan.',
    at: 0.63,
  },
  {
    id: 7,
    align: 'right',
    kicker: '08 — The Grand Room',
    title: 'Where the formal hours are kept',
    body: 'Beneath the columns and cornice, the larger chamber waits for the set-piece moments — the openings, the addresses, the record of a nation.',
    at: 0.81,
  },
  {
    id: 8,
    align: 'left',
    kicker: '09 — The Halls',
    title: 'Power keeps walking',
    body: 'Beyond the chambers the corridors run long and bright. Every door is a portfolio; every footstep is on its way to somewhere that matters.',
    at: 0.9,
  },
]

export default function CinematicLanding() {
  const rootRef = useRef(null)
  const pinRef = useRef(null)
  const frameRef = useRef(null)
  const progressRef = useRef(0)
  const barRef = useRef(null)

  useLayoutEffect(() => {
    initSmoothScroll()

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: pinRef.current,
        start: 'top top',
        end: '+=12000',
        pin: true,
        scrub: 1,
        onUpdate: (self) => {
          progressRef.current = self.progress
          if (frameRef.current) frameRef.current(self.progress)
          if (barRef.current)
            barRef.current.style.transform = `scaleX(${self.progress})`
        },
      })
    }, rootRef)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={rootRef}>
      {/* Intro */}
      <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden">
        {/* faint poster of the Parliament House exterior at dusk */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{ backgroundImage: 'url(/frames/f001.webp)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0c12]/70 via-[#0a0c12]/40 to-[#0a0c12]" />
        <div className="relative flex flex-col items-center">
          <p className="text-[11px] tracking-[0.5em] uppercase text-amber-200/60 mb-7">
            Dion Lintos
          </p>
          <h1 className="font-[Fraunces] text-5xl md:text-8xl font-light text-center text-balance max-w-4xl px-6 leading-[1.05]">
            Parliament House
          </h1>
          <p className="mt-8 max-w-md text-center text-neutral-300/80 text-sm md:text-base leading-relaxed px-6">
            From the first drawn line to the halls where a nation decides.
          </p>
          <p className="mt-14 text-[11px] tracking-[0.35em] uppercase text-neutral-400 animate-pulse">
            Scroll to begin
          </p>
        </div>
      </section>

      {/* Pinned cinematic section */}
      <section ref={pinRef} className="h-screen w-full relative overflow-hidden">
        <FrameSequence ref={frameRef} progressRef={progressRef} />

        {/* cinematic vignette for depth + text legibility */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(120% 90% at 50% 45%, transparent 38%, rgba(5,7,12,0.6) 100%)',
          }}
        />

        {/* scroll progress bar */}
        <div className="absolute top-0 left-0 w-full h-[2px] bg-white/5">
          <div
            ref={barRef}
            className="h-full w-full origin-left bg-gradient-to-r from-amber-300/70 to-amber-100/90"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>

        {CHAPTERS.map((c) => (
          <Chapter key={c.id} chapter={c} progressRef={progressRef} />
        ))}
        <ChapterIndicator chapters={CHAPTERS} progressRef={progressRef} />
      </section>

      {/* Outro */}
      <section className="relative min-h-screen flex flex-col items-center justify-center gap-8 py-32 overflow-hidden">
        <p className="text-[11px] tracking-[0.5em] uppercase text-amber-200/50">
          From drawing to decision
        </p>
        <h2 className="font-[Fraunces] text-4xl md:text-7xl font-light text-center text-balance max-w-3xl px-6 leading-[1.08]">
          Every law a country lives by began in a room exactly like these.
        </h2>
        <p className="text-neutral-300/80 max-w-xl text-center px-6 leading-relaxed">
          Architecture doesn’t just shelter government — it shapes it. The circle,
          the table, the long hall: each one quietly decides how power is allowed
          to behave.
        </p>
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
          className="mt-6 inline-flex items-center gap-3 text-[11px] tracking-[0.35em] uppercase text-amber-100/80 border border-amber-200/20 rounded-full px-7 py-3 hover:border-amber-200/50 hover:text-amber-100 transition-colors"
        >
          Walk it again
        </a>
        <p className="mt-10 text-[11px] tracking-[0.3em] uppercase text-neutral-500">
          Dion Lintos · Parliament House
        </p>
      </section>
    </div>
  )
}
