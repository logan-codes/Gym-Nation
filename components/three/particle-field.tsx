"use client"

import * as React from "react"
import { useRef, useMemo } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import * as THREE from "three"

function Particles({ count = 800 }: { count?: number }) {
  const mesh = useRef<THREE.Points>(null!)
  const lightRef = useRef<THREE.PointLight>(null!)

  const [positions, colors] = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)

    // Gold palette RGB values
    const goldColors = [
      [0.722, 0.525, 0.043], // #B8860B
      [0.831, 0.686, 0.216], // #D4AF37
      [0.957, 0.769, 0.188], // #F4C430
      [0.788, 0.635, 0.153], // #C9A227
    ]

    for (let i = 0; i < count; i++) {
      // Sphere distribution
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      const r = 3 + Math.random() * 5

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      positions[i * 3 + 2] = r * Math.cos(phi)

      const color = goldColors[Math.floor(Math.random() * goldColors.length)]
      colors[i * 3] = color[0]
      colors[i * 3 + 1] = color[1]
      colors[i * 3 + 2] = color[2]
    }
    return [positions, colors]
  }, [count])

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    if (mesh.current) {
      mesh.current.rotation.y = t * 0.04
      mesh.current.rotation.x = Math.sin(t * 0.02) * 0.1
    }
    if (lightRef.current) {
      lightRef.current.position.x = Math.sin(t * 0.3) * 4
      lightRef.current.position.z = Math.cos(t * 0.3) * 4
    }
  })

  return (
    <>
      <pointLight
        ref={lightRef}
        color="#D4AF37"
        intensity={4}
        distance={12}
      />
      <ambientLight color="#0B0D08" intensity={0.5} />
      <points ref={mesh}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[colors, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.025}
          vertexColors
          transparent
          opacity={0.8}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </>
  )
}

export function ParticleField() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 75 }}
      style={{ background: "transparent" }}
      gl={{ antialias: true, alpha: true }}
      aria-hidden="true"
    >
      <Particles />
    </Canvas>
  )
}
