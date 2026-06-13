'use client'

import { motion } from 'framer-motion'

const reasons = [
  'You make every idea feel possible.',
  'Your presence turns calm into magic.',
  'You inspire me to be more courageous.',
  'Your laughter is my favorite soundtrack.',
  'With you, every direction feels like home.'
]

export default function FloatingReasons() {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-24 sm:px-8 lg:px-10">
      <div className="space-y-6 text-center">
        <span className="text-sm uppercase tracking-[0.28em] text-slate-400">Why you are special</span>
        <h2 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">Floating reasons that glow like constellations.</h2>
        <p className="mx-auto max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
          Elegant 3D-style cards drift gently across a dark field, each one highlighting a reason why your love story is extraordinary.
        </p>
      </div>
      <div className="mt-12 grid gap-8 lg:grid-cols-3">
        {reasons.map((reason, index) => (
          <motion.div key={reason}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.9, delay: index * 0.12 }}
            className="group relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 p-8 text-left shadow-soft backdrop-blur-3xl hover:-translate-y-2 hover:border-white/20">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(125,95,255,0.18),transparent_30%)] opacity-70" />
            <div className="relative z-10 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.32em] text-slate-300">
                Reason {index + 1}
              </div>
              <p className="text-xl font-semibold text-white">{reason}</p>
              <p className="text-sm leading-7 text-slate-300">A short, luminous reflection that celebrates the heart of what makes you unforgettable.</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
