'use client'

import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'

const stars = [
  { label: 'Your smile', message: 'Lights up every dark corner with ease.' },
  { label: 'Your kindness', message: 'Feels like a warm aurora in winter.' },
  { label: 'Your curiosity', message: 'Turns every moment into a new adventure.' },
  { label: 'Your strength', message: 'Brings calm and beauty to the chaos.' },
  { label: 'Your laugh', message: 'Is a melody I want to hear forever.' }
]

export default function Constellation() {
  const [active, setActive] = useState(0)
  const positions = useMemo(() => [
    { left: '15%', top: '22%' },
    { left: '72%', top: '18%' },
    { left: '48%', top: '52%' },
    { left: '23%', top: '70%' },
    { left: '80%', top: '65%' }
  ], [])

  return (
    <section className="mx-auto max-w-7xl px-6 pb-24 sm:px-8 lg:px-10">
      <div className="space-y-6 text-center">
        <span className="text-sm uppercase tracking-[0.28em] text-slate-400">The constellation</span>
        <h2 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">Hover the stars to reveal a secret constellation of compliments.</h2>
        <p className="mx-auto max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
          Each glowing point hides a message crafted for you — a constellation of memories, qualities, and heartfelt admiration.
        </p>
      </div>
      <div className="relative mt-12 overflow-hidden rounded-[40px] border border-white/10 bg-black/30 p-8 shadow-soft backdrop-blur-3xl">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,114,176,0.12),_transparent_22%),radial-gradient(circle_at_bottom_right,_rgba(3,250,189,0.12),_transparent_24%)]" />
        <div className="relative h-[520px] overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-slate-950/80 via-black/50 to-slate-950/70 p-6">
          {positions.map((pos, index) => (
            <motion.button key={stars[index].label}
              type="button"
              whileHover={{ scale: 1.12 }}
              className="absolute flex h-16 w-16 items-center justify-center rounded-full border border-white/15 bg-white/5 text-xs font-semibold uppercase tracking-[0.32em] text-white shadow-glow backdrop-blur-xl transition"
              style={{ left: pos.left, top: pos.top }}
              onClick={() => setActive(index)}
              onMouseEnter={() => setActive(index)}>
              {index + 1}
            </motion.button>
          ))}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(125,95,255,0.18),transparent_26%)]" />
        </div>
        <div className="mt-10 rounded-[32px] border border-white/10 bg-black/80 p-8 text-left shadow-soft backdrop-blur-3xl">
          <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Active star</p>
          <h3 className="mt-3 text-3xl font-semibold text-white">{stars[active].label}</h3>
          <p className="mt-4 text-base leading-8 text-slate-300">{stars[active].message}</p>
        </div>
      </div>
    </section>
  )
}
