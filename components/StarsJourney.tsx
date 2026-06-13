'use client'

import { useEffect, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion } from 'framer-motion'
import type { Mesh } from 'three'

function MovingStar({ color, path, starRef }: { color: string; path: [number, number, number]; starRef: React.MutableRefObject<Mesh | null> }) {
  useFrame(({ clock }) => {
    if (!starRef.current) return
    const time = clock.getElapsedTime()
    starRef.current.rotation.x = time * 0.7
    starRef.current.rotation.y = time * 0.9
  })

  return (
    <mesh ref={starRef} position={path}>
      <sphereGeometry args={[0.55, 32, 32]} />
      <meshStandardMaterial emissive={color} color={color} emissiveIntensity={0.95} transparent opacity={0.92} />
    </mesh>
  )
}

export default function StarsJourney() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const starARef = useRef<Mesh | null>(null)
  const starBRef = useRef<Mesh | null>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    if (!sectionRef.current || !starARef.current || !starBRef.current) return

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top center',
        end: 'bottom center',
        scrub: 0.8,
        invalidateOnRefresh: true
      }
    })

    timeline
      .to(starARef.current.position, { x: -1.2, y: 0.8, z: -1.2, duration: 1, ease: 'power1.out' }, 0)
      .to(starBRef.current.position, { x: 1.2, y: -0.1, z: -0.8, duration: 1, ease: 'power1.out' }, 0)
      .to(starARef.current.scale, { x: 1.05, y: 1.05, z: 1.05, duration: 0.8 }, 0)
      .to(starBRef.current.scale, { x: 1.05, y: 1.05, z: 1.05, duration: 0.8 }, 0)

    return () => {
      timeline.kill()
      ScrollTrigger.refresh()
    }
  }, [])

  return (
    <section ref={sectionRef} className="mx-auto max-w-7xl px-6 pb-24 sm:px-8 lg:px-10">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div className="space-y-6">
          <span className="text-sm uppercase tracking-[0.28em] text-slate-400">Two stars, one path</span>
          <h2 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">A cosmic dance that converges with every scroll.</h2>
          <p className="max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
            Two luminous stars start apart in deep space and travel together as the story unfolds, mirroring the way your lives have grown closer.
          </p>
        </div>
        <motion.div initial={{ opacity: 0, y: 48 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 1 }} className="relative overflow-hidden rounded-[36px] border border-white/10 bg-black/30 p-6 shadow-soft backdrop-blur-3xl">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(125,95,255,0.14),_transparent_30%)]" />
          <div className="relative h-[420px] sm:h-[520px]">
            <Canvas camera={{ position: [0, 0, 8], fov: 52 }}>
              <ambientLight intensity={0.7} />
              <pointLight position={[4, 4, 4]} intensity={1.1} color="#a18cff" />
              <MovingStar color="#e0aaff" path={[-2.5, 0.5, -2.5]} starRef={starARef} />
              <MovingStar color="#60f7ff" path={[2.5, -0.5, -1.2]} starRef={starBRef} />
              <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -2.5, -4]}> 
                <ringGeometry args={[3.25, 3.75, 96]} />
                <meshStandardMaterial color="#ffffff" transparent opacity={0.05} side={2} />
              </mesh>
            </Canvas>
          </div>
          <div className="mt-6 text-sm uppercase tracking-[0.28em] text-slate-400">Scroll-driven alignment</div>
        </motion.div>
      </div>
    </section>
  )
}
