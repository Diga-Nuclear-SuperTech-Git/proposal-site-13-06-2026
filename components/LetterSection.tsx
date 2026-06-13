'use client'

import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'

const paragraphs = [
  'From the moment our stories began to overlap, each chapter became more vivid and alive.',
  'There is a beautiful geometry in the way your laugh matches the rhythm of my days.',
  'Every ordinary hour feels extraordinary because of the care, the confidence, and the courage you bring.',
  'This letter is a promise written in light and motion: to continue choosing you in every equation of the future.'
]

export default function LetterSection() {
  const [typed, setTyped] = useState('')
  const lines = useMemo(() => paragraphs.join(' '), [])

  useEffect(() => {
    let current = ''
    let index = 0
    let active = true

    const frame = () => {
      if (!active || index >= lines.length) return
      current += lines[index]
      index += 1
      setTyped(current)
      window.requestAnimationFrame(frame)
    }

    const timeout = window.setTimeout(frame, 600)
    return () => {
      active = false
      window.clearTimeout(timeout)
    }
  }, [lines])

  return (
    <section className="mx-auto max-w-7xl px-6 pb-24 sm:px-8 lg:px-10">
      <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div className="space-y-6">
          <span className="text-sm uppercase tracking-[0.28em] text-slate-400">The letter</span>
          <h2 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">A typewritten message from the heart.</h2>
          <p className="max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
            Elegant text reveals one line at a time, offering the warm intimacy of a handwritten letter blended with cinematic motion.
          </p>
        </div>
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 1 }} className="rounded-[36px] border border-white/10 bg-white/5 p-10 shadow-soft backdrop-blur-3xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-4 py-2 text-xs uppercase tracking-[0.3em] text-slate-300">
            <span className="h-2 w-2 rounded-full bg-aurora" />
            <span>Open letter</span>
          </div>
          <div className="min-h-[260px] whitespace-pre-wrap text-lg leading-8 text-slate-200">
            {typed}
            <span className="inline-block h-6 w-1 animate-pulse rounded-full bg-aurora/80 align-middle" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
