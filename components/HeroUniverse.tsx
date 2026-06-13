'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { motion } from 'framer-motion'
import { useMemo, useRef, useState } from 'react'
import { Group, Mesh, Vector3 } from 'three'

function StarParticle() {
  const ref = useRef<Mesh>(null)
  const [position] = useState(() => new Vector3((Math.random() - 0.5) * 20, (Math.random() - 0.5) * 12, (Math.random() - 0.5) * 30))
  const speed = 0.0007 + Math.random() * 0.002

  useFrame(() => {
    if (!ref.current) return
    ref.current.position.y -= speed
    if (ref.current.position.y < -12) ref.current.position.y = 12
  })

  return <mesh ref={ref} position={position}>
    <sphereGeometry args={[0.03, 6, 6]} />
    <meshBasicMaterial color="#ffffff" opacity={0.65} transparent />
  </mesh>
}

function OrbitField({ pointer }: { pointer: { x: number; y: number } }) {
  const groupRef = useRef<Group>(null)
  const stars = useMemo(
    () => Array.from({ length: 70 }, () => [Math.random() * 16 - 8, Math.random() * 12 - 6, Math.random() * 10 - 5] as [number, number, number]),
    []
  )

  useFrame(({ clock }) => {
    if (!groupRef.current) return
    groupRef.current.rotation.y = clock.getElapsedTime() * 0.05 + pointer.x * 0.003
    groupRef.current.rotation.x = pointer.y * 0.002
  })

  return (
    <group ref={groupRef}>
      {stars.map((pos, index) => (
        <mesh key={index} position={pos}>
          <sphereGeometry args={[0.08, 10, 10]} />
          <meshStandardMaterial emissive="#7d5fff" color="#7d5fff" emissiveIntensity={0.9} transparent opacity={0.85} />
        </mesh>
      ))}
      <mesh position={[0, 1.1, -1]}>
        <sphereGeometry args={[1.1, 32, 32]} />
        <meshStandardMaterial color="#fff" transparent opacity={0.07} roughness={0.5} />
      </mesh>
    </group>
  )
}

export default function HeroUniverse() {
  const [pointer, setPointer] = useState({ x: 0, y: 0 })
  const stars = useMemo(() => Array.from({ length: 150 }), [])

  return (
    <section className="relative h-screen overflow-hidden bg-[radial-gradient(circle_at_center,_rgba(72,63,255,0.16),_transparent_30%),linear-gradient(180deg,_rgba(9,10,18,0.95)_0%,_rgba(4,5,10,0.84)_50%,_rgba(0,0,0,0.88)_100%)]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,114,176,0.14),transparent_20%),radial-gradient(circle_at_80%_15%,_rgba(3,250,189,0.1),transparent_18%)] pointer-events-none" />
      <Canvas className="absolute inset-0" camera={{ position: [0, 0, 9], fov: 45 }}>
        <ambientLight intensity={0.9} />
        <pointLight position={[5, 5, 5]} intensity={1.2} color="#d3d9ff" />
        <OrbitField pointer={pointer} />
        {stars.map((_, index) => (
          <StarParticle key={index} />
        ))}
      </Canvas>

      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col items-start justify-center px-6 py-10 sm:px-8 lg:px-10" onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect()
        setPointer({ x: (event.clientX - rect.left) / rect.width - 0.5, y: (event.clientY - rect.top) / rect.height - 0.5 })
      }}>
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: 'easeOut' }} className="relative max-w-3xl rounded-[36px] border border-white/10 bg-black/30 p-10 backdrop-blur-3xl shadow-soft">
          <div className="mb-6 inline-flex items-center gap-3 rounded-full bg-white/5 px-4 py-2 text-sm text-slate-300 backdrop-blur-xl">
            <span className="h-2 w-2 rounded-full bg-aurora" />
            <span>Interactive world premiere</span>
          </div>
          <h1 className="text-5xl font-semibold leading-tight tracking-[-0.04em] text-white sm:text-6xl lg:text-7xl">
            When two stars decide to move together, the universe listens.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
            Experience a proposal website where motion, myth, science, and affection are woven into one cinematic moment.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <motion.span whileHover={{ y: -2 }} className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm uppercase tracking-[0.32em] text-slate-300">Scroll to reveal</motion.span>
            <motion.span whileHover={{ y: -2 }} className="rounded-full border border-aurora/30 bg-aurora/10 px-5 py-3 text-sm uppercase tracking-[0.32em] text-aurora">Cosmic love</motion.span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
