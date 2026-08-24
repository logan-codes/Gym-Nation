"use client"

import * as React from "react"
import dynamic from "next/dynamic"
import Link from "next/link"
import { motion, useReducedMotion, type Variants } from "framer-motion"
import { ArrowDown, Dumbbell, Flame, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"

// Lazy-load the canvas animation — never SSR'd
const ParticleField = dynamic(
  () => import("@/components/three/particle-field").then((m) => m.ParticleField),
  { ssr: false, loading: () => null },
)

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
}

const slideUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
}

const slideRight: Variants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
}

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      id="hero"
      className="relative flex min-h-svh items-center justify-center overflow-hidden bg-background-alt"
      aria-label="Hero section"
    >
      {/* Speed-line canvas animation */}
      <div className="absolute inset-0 z-0" aria-hidden="true" role="presentation">
        {!prefersReducedMotion && <ParticleField />}

        {/* Vignette overlay — keeps text readable */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 90% 80% at 50% 55%, transparent 0%, rgba(8,9,9,0.6) 50%, rgba(8,9,9,0.97) 100%)",
          }}
        />

        {/* Bottom dark fade */}
        <div
          className="absolute bottom-0 left-0 right-0 h-40"
          style={{ background: "linear-gradient(to top, rgba(8,9,9,1), transparent)" }}
        />
      </div>

      {/* Reduced-motion fallback */}
      {prefersReducedMotion && (
        <div
          className="absolute inset-0 z-0"
          style={{
            background:
              "radial-gradient(ellipse 100% 100% at 50% 0%, rgba(232,184,75,0.1) 0%, transparent 60%)",
          }}
          aria-hidden="true"
        />
      )}

      {/* Left accent bar — gym design element */}
      <motion.div
        className="absolute left-0 top-0 bottom-0 w-1 z-10"
        style={{ background: "linear-gradient(to bottom, transparent, #E8321A, #E8B84B, transparent)" }}
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
        aria-hidden="true"
      />

      {/* Content */}
      <motion.div
        className="relative z-10 mx-auto max-w-6xl px-6 py-24 lg:px-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Eyebrow — location badge */}
        <motion.div variants={slideRight} className="flex items-center gap-3 mb-5">
          <Flame size={14} className="text-power-red" aria-hidden="true" />
          <p className="eyebrow text-gold">
            GYM NATION Trichy · KK Nagar & Puthur · Best Gym in Tiruchirappalli
          </p>
        </motion.div>

        {/* Main headline — massive, gym-poster style */}
        <motion.div variants={slideUp}>
          <h1
            className="font-display leading-none tracking-tight text-foreground"
            style={{ fontSize: "clamp(3.5rem, 13vw, 9rem)", fontWeight: 900, lineHeight: 0.92 }}
          >
            <span className="block">300+ LIVES</span>
            <span className="block text-gold-shimmer">TRANSFORMED</span>
            <span className="block">& COUNTING</span>
          </h1>
        </motion.div>

        {/* Power bar — decorative */}
        <motion.div
          variants={slideUp}
          className="mt-6 mb-8 flex items-center gap-3"
        >
          <div
            className="h-1 w-20 rounded-full"
            style={{ background: "linear-gradient(90deg, #E8321A, #E8B84B)" }}
          />
          <Dumbbell size={16} className="text-gold-muted" aria-hidden="true" />
          <div
            className="h-px w-12 rounded-full opacity-40"
            style={{ background: "#E8B84B" }}
          />
        </motion.div>

        {/* Sub headline */}
        <motion.p
          variants={slideUp}
          className="max-w-xl font-sans text-base font-light leading-relaxed text-foreground/65 sm:text-lg"
        >
          We don't just promise results — we prove them. From weight loss to muscle gain,
          over 300 members in Trichy have shattered their limits. Two branches: KK Nagar & Puthur.
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={slideUp}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Button
            asChild
            size="lg"
            className="bg-gold px-9 py-6 font-display text-base font-bold tracking-wider uppercase text-background-alt hover:bg-gold-light transition-all duration-200 shadow-[0_0_30px_rgba(232,184,75,0.4)]"
            style={{ letterSpacing: "0.1em" }}
          >
            <Link href="/#contact">Enquire Now →</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="group border-gold/25 bg-transparent px-9 py-6 font-display text-base font-bold tracking-wider uppercase text-foreground hover:border-gold/50 hover:bg-gold/5"
            style={{ letterSpacing: "0.1em" }}
          >
            <Link href="/#calculators" className="flex items-center gap-2">
              <Zap size={15} className="text-gold" aria-hidden="true" />
              BMI & Diet Calc
            </Link>
          </Button>
        </motion.div>

        {/* Stats strip — 3 power numbers */}
        <motion.div
          variants={slideUp}
          className="mt-20 grid grid-cols-3 divide-x divide-gold/10 border-t border-gold/10 pt-10"
        >
          {[
            { value: "300+", label: "Lives Transformed" },
            { value: "2", label: "Branches in Trichy" },
            { value: "5 AM", label: "Opens Daily" },
          ].map(({ value, label }) => (
            <div key={label} className="text-center px-4">
              <p
                className="font-display font-black text-gold-gradient"
                style={{ fontSize: "clamp(1.8rem, 5vw, 3rem)", lineHeight: 1 }}
              >
                {value}
              </p>
              <p className="eyebrow mt-2 text-muted-foreground">{label}</p>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      {!prefersReducedMotion && (
        <motion.div
          className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 0.6 }}
          aria-hidden="true"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown size={18} className="text-gold/40" />
          </motion.div>
        </motion.div>
      )}
    </section>
  )
}
