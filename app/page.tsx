'use client'

import dynamic from 'next/dynamic'
import { motion } from 'framer-motion'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { ArrowRight } from 'lucide-react'

const HeroUniverse = dynamic(() => import('@/components/HeroUniverse'), { ssr: false })
const MemoryTimeline = dynamic(() => import('@/components/MemoryTimeline'), { ssr: false })
const StarsJourney = dynamic(() => import('@/components/StarsJourney'), { ssr: false })
const LetterSection = dynamic(() => import('@/components/LetterSection'), { ssr: false })
const Constellation = dynamic(() => import('@/components/Constellation'), { ssr: false })
const FloatingReasons = dynamic(() => import('@/components/FloatingReasons'), { ssr: false })

const gridCards = [
  {
    title: 'Probability',
    description: 'Against all odds, our paths crossed in a universe where every tiny choice led us straight here.'
  },
  {
    title: 'Chaos Theory',
    description: 'A whisper of uncertainty became a perfect storm of love, where small moments changed everything.'
  },
  {
    title: 'Butterfly Effect',
    description: 'One gentle flutter of fate sent ripples across time, carrying us toward a shared horizon.'
  },
  {
    title: 'Golden Ratio',
    description: 'Our story balances passion and grace like a hidden geometry of the heart.'
  }
]

const timelineEntries = [
  { title: 'First Encounter', subtitle: 'A spark across the room', description: 'A single conversation that felt like a lifetime ago, now the beginning of forever.' },
  { title: 'Midnight Ideas', subtitle: 'Dreaming together', description: 'Late-night plans and quiet promises that turned into a beautiful shared direction.' },
  { title: 'Shared Adventures', subtitle: 'Art, travel, and whispers', description: 'Moments that built a luminous memory trail under the same sky.' },
  { title: 'The Everyday', subtitle: 'Comfort in the details', description: 'Every ordinary morning became extraordinary because you were there.' }
]

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[radial-gradient(circle_at_top,_rgba(125,95,255,0.18),_transparent_34%),radial-gradient(circle_at_20%_10%,_rgba(3,250,189,0.12),_transparent_28%),linear-gradient(180deg,_#05060d_0%,_#070912_55%,_#020209_100%)] text-white">
      <HeroUniverse />

      <section className="relative mx-auto max-w-7xl px-6 pb-24 pt-16 sm:px-8 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div className="space-y-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.28em] text-slate-300 backdrop-blur-xl">
              Proposal Presentation
            </span>
            <h1 className="max-w-3xl text-5xl font-bold leading-tight tracking-[-0.05em] text-white sm:text-6xl lg:text-7xl">
              A cosmic love story built with mathematics, motion, and meaning.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
              Explore a world where two stars fall into orbit, hidden constellations reveal secrets, and the question at the heart of the universe appears at the perfect moment.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild>
                <a href="#finale">Propose the night</a>
              </Button>
              <Button variant="secondary" asChild>
                <a href="#mathematics">Discover the formula</a>
              </Button>
            </div>
          </div>
          <div className="space-y-6 rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-soft backdrop-blur-2xl">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-slate-400">The Proposal</p>
                <h2 className="mt-2 text-3xl font-semibold text-white">A world-class cinematic experience</h2>
              </div>
              <Badge>Live</Badge>
            </div>
            <p className="text-sm leading-6 text-slate-300">
              Built with Tailwind CSS, Framer Motion, GSAP, Three.js, Lenis, and premium visual storytelling. Designed to feel like an Apple launch, a gallery, and a love letter.
            </p>
          </div>
        </div>
      </section>

      <section id="mathematics" className="mx-auto max-w-7xl px-6 pb-24 sm:px-8 lg:px-10">
        <div className="mb-12 space-y-4 text-center">
          <span className="text-sm uppercase tracking-[0.28em] text-slate-400">The Mathematics of Us</span>
          <h2 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">How science and serendipity aligned our stars.</h2>
          <p className="mx-auto max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            Learn how probability, chaos theory, the butterfly effect, and the golden ratio connect to your love story in a way that feels meaningful, magical, and unforgettable.
          </p>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          {gridCards.map((card) => (
            <Card key={card.title} className="group overflow-hidden border border-white/10 bg-white/5 p-8 transition duration-500 hover:-translate-y-1 hover:bg-white/10">
              <span className="text-sm uppercase tracking-[0.3em] text-slate-400">{card.title}</span>
              <p className="mt-4 text-xl font-semibold text-white">{card.title}</p>
              <p className="mt-4 leading-7 text-slate-300">{card.description}</p>
              <div className="mt-6 flex items-center gap-3 text-slate-200 opacity-80 transition group-hover:opacity-100">
                <span className="h-2 w-2 rounded-full bg-aurora" />
                <span>Discover the meaning behind the motion.</span>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <MemoryTimeline entries={timelineEntries} />
      <StarsJourney />
      <LetterSection />
      <Constellation />
      <FloatingReasons />

      <section id="finale" className="relative mx-auto max-w-7xl px-6 pb-28 pt-20 sm:px-8 lg:px-10">
        <div className="rounded-[40px] border border-white/10 bg-[rgba(255,255,255,0.04)] p-10 shadow-soft backdrop-blur-3xl">
          <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
            <div className="space-y-6">
              <span className="text-sm uppercase tracking-[0.3em] text-slate-400">Grand Finale</span>
              <h2 className="text-5xl font-semibold tracking-tight text-white sm:text-6xl">Stars align into one single heart-shaped galaxy.</h2>
              <p className="max-w-2xl text-lg leading-8 text-slate-300">
                Watch the movement build toward the moment that matters most, with a cinematic reveal that feels intimate, joyful, and unforgettable.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })}>
                  Read the proposal
                </Button>
                <Button variant="secondary" asChild>
                  <a href="#">Celebrate together</a>
                </Button>
              </div>
            </div>
            <div className="rounded-[32px] border border-white/10 bg-[#090b15] p-12 text-center shadow-glow">
              <div className="mb-8 inline-flex rounded-3xl bg-gradient-to-br from-fuchsia-500/20 via-cyan-400/15 to-indigo-500/10 p-1">
                <div className="rounded-3xl bg-black/90 px-8 py-6">
                  <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Will you be mine?</p>
                  <p className="mt-5 text-5xl font-semibold text-white">Yes.</p>
                </div>
              </div>
              <p className="text-slate-300">A celebration blooms into a galaxy of confetti and soft aurora light, making this moment feel like destiny.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
