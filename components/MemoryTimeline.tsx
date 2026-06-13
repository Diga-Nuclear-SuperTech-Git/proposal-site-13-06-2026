'use client'

import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

interface TimelineEntry {
  title: string
  subtitle: string
  description: string
}

interface MemoryTimelineProps {
  entries: TimelineEntry[]
}

export default function MemoryTimeline({ entries }: MemoryTimelineProps) {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const cards = gsap.utils.toArray('.timeline-card') as HTMLElement[]

    cards.forEach((card) => {
      gsap.from(card as HTMLElement, {
        opacity: 0,
        y: 80,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 85%',
          end: 'top 60%',
          scrub: false
        }
      })
    })
  }, [])

  return (
    <section className="mx-auto max-w-7xl px-6 pb-24 sm:px-8 lg:px-10">
      <div className="mb-12 space-y-3 text-center">
        <span className="text-sm uppercase tracking-[0.28em] text-slate-400">The timeline of us</span>
        <h2 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">Memory milestones with cinematic motion.</h2>
        <p className="mx-auto max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
          A scroll-triggered journey of memories, each moment glowing with parallax and layered atmosphere.
        </p>
      </div>
      <div className="space-y-8">
        {entries.map((entry, index) => (
          <motion.div key={entry.title} className="timeline-card overflow-hidden rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-soft backdrop-blur-xl"
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.9, ease: 'easeOut', delay: index * 0.1 }}>
            <div className="flex items-center gap-4 text-slate-300">
              <span className="flex h-12 w-12 items-center justify-center rounded-3xl bg-white/5 text-lg font-semibold text-white shadow-glow">{index + 1}</span>
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-slate-400">{entry.subtitle}</p>
                <h3 className="mt-3 text-2xl font-semibold text-white">{entry.title}</h3>
              </div>
            </div>
            <p className="mt-6 text-slate-300 leading-8">{entry.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
