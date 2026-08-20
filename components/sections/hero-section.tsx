"use client"

import * as React from "react"
import dynamic from "next/dynamic"
import Link from "next/link"
import { motion, useReducedMotion, type Variants } from "framer-motion"
import { ArrowDown, Play } from "lucide-react"
import { Button } from "@/components/ui/button"

// Lazy-load the heavy Three.js canvas — never SSR'd
const ParticleField = dynamic(
  () => import("@/components/three/particle-field").then((m) => m.ParticleField),
  { ssr: false, loading: () => null },
)

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion()

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.18,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 28 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.9, ease: [0.25, 0.1, 0.25, 1] as const },
    },
  }


  return (
    <section
      id="hero"
      className="relative flex min-h-svh items-center justify-center overflow-hidden bg-background-alt"
      aria-label="Hero section"
    >
      {/* Three.js particle background */}
      <div
        className="absolute inset-0 z-0"
        aria-hidden="true"
        role="presentation"
      >
        {!prefersReducedMotion && <ParticleField />}

        {/* Radial gradient overlay for text legibility */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 70% at 50% 60%, transparent 0%, rgba(11,13,8,0.65) 55%, rgba(11,13,8,0.97) 100%)",
          }}
        />
      </div>

      {/* Reduced-motion static gradient bg */}
      {prefersReducedMotion && (
        <div
          className="absolute inset-0 z-0"
          style={{
            background:
              "radial-gradient(ellipse 100% 100% at 50% 0%, rgba(184,134,11,0.12) 0%, transparent 60%)",
          }}
          aria-hidden="true"
        />
      )}

      {/* Content */}
      <motion.div
        className="relative z-10 mx-auto max-w-5xl px-6 py-32 text-center lg:px-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Eyebrow */}
        <motion.p className="eyebrow mb-6" variants={itemVariants}>
          Elite Coaching · Personal Brand · Community
        </motion.p>

        {/* Main headline */}
        <motion.h1
          className="font-display text-6xl font-light leading-none tracking-tight text-foreground sm:text-7xl lg:text-8xl xl:text-9xl"
          variants={itemVariants}
        >
          Forge Your{" "}
          <span className="text-gold-shimmer italic">Legacy</span>
        </motion.h1>

        {/* Sub headline */}
        <motion.p
          className="mx-auto mt-8 max-w-xl font-sans text-lg font-light leading-relaxed text-foreground/70 lg:text-xl"
          variants={itemVariants}
        >
          Premium fitness coaching blended with the storytelling power of a
          top fitness creator. This is where transformation begins.
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row"
          variants={itemVariants}
        >
          <Button
            asChild
            size="lg"
            className="bg-gold px-8 py-6 font-sans text-base font-semibold text-background-alt hover:bg-gold-light gold-glow transition-all duration-300"
          >
            <Link href="#programs">Explore Programs</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="group border-gold/30 bg-transparent px-8 py-6 font-sans text-base font-light text-foreground hover:border-gold/60 hover:bg-gold/5"
          >
            <Link href="#content" className="flex items-center gap-2">
              <Play
                size={16}
                className="text-gold transition-transform duration-200 group-hover:scale-110"
                aria-hidden="true"
              />
              Watch My Story
            </Link>
          </Button>
        </motion.div>

        {/* Stats strip */}
        <motion.div
          className="mt-20 flex items-center justify-center gap-12 border-t border-gold/10 pt-10 sm:gap-20"
          variants={itemVariants}
        >
          {[
            { value: "500K+", label: "Followers" },
            { value: "2M+", label: "Views" },
            { value: "1,200+", label: "Members Trained" },
          ].map(({ value, label }) => (
            <div key={label} className="text-center">
              <p className="font-display text-3xl font-light text-gold-gradient lg:text-4xl">
                {value}
              </p>
              <p className="eyebrow mt-1 text-muted-foreground">{label}</p>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      {!prefersReducedMotion && (
        <motion.div
          className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.6 }}
          aria-hidden="true"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown size={20} className="text-gold/50" />
          </motion.div>
        </motion.div>
      )}
    </section>
  )
}
