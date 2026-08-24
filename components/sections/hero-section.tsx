"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, type Variants } from "framer-motion"
import { ArrowRight, Dumbbell, Flame, MapPin, Sparkles, Trophy, Users, Zap, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CounterBadge } from "@/components/ui/animated-counter"

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
}

const slideUp: Variants = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
}

export function HeroSection() {
  const videoRef = React.useRef<HTMLVideoElement>(null)

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-background-alt pt-20 pb-16 lg:pt-24 lg:pb-20"
      aria-label="Hero section"
    >
      {/* ── Background Video & Ambience ─────────────────────────────── */}
      <div className="absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        {/* Real Gym Nation Workout Video */}
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 h-full w-full object-cover scale-105 opacity-35 transition-opacity duration-1000 filter brightness-[0.7] contrast-[1.1]"
        >
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>

        {/* Multi-layered cinematic gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-background-alt via-background-alt/85 to-background-alt/90" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background-alt/80" />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 70% 60% at 50% 40%, rgba(232, 184, 75, 0.08) 0%, transparent 70%)",
          }}
        />

        {/* Subtle grid lines for athletic structure */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #E8B84B 1px, transparent 1px), linear-gradient(to bottom, #E8B84B 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* ── Main Hero Content ────────────────────────────────────────── */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10 w-full">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          
          {/* Left Column — Core Copy & CTAs */}
          <motion.div
            className="lg:col-span-7 xl:col-span-7 flex flex-col items-start"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Top Badges: Brand & Branches */}
            <motion.div variants={slideUp} className="flex flex-wrap items-center gap-2.5 mb-5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-gold backdrop-blur-md">
                <Flame size={13} className="text-power-red" />
                Trichy&apos;s #1 Gym &amp; Fitness Hub
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-muted-foreground backdrop-blur-md">
                <MapPin size={12} className="text-gold-muted" />
                KK Nagar &amp; Puthur Branches
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              variants={slideUp}
              className="font-display font-black uppercase tracking-tight text-foreground text-left"
              style={{
                fontSize: "clamp(2.75rem, 7.5vw, 6rem)",
                lineHeight: 0.95,
              }}
            >
              <span className="block text-foreground">WE DON&apos;T PROMISE</span>
              <span className="block text-gold-shimmer">RESULTS.</span>
              <span className="block text-foreground">WE PROVE THEM.</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={slideUp}
              className="mt-6 max-w-xl font-sans text-base leading-relaxed text-foreground/75 sm:text-lg text-left"
            >
              From drastic fat loss to championship muscle gain, over <span className="font-semibold text-foreground">300+ members in Trichy</span> have shattered their limits with Coach Dharun and our certified trainers across <span className="text-gold font-medium">KK Nagar &amp; Puthur</span>.
            </motion.p>

            {/* Key feature checkmarks */}
            <motion.div variants={slideUp} className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-foreground/80">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 size={14} className="text-gold" />
                <span>30+ Imported Machines</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 size={14} className="text-gold" />
                <span>Certified Personal Trainers</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 size={14} className="text-gold" />
                <span>Opens Daily from 5:00 AM</span>
              </div>
            </motion.div>

            {/* CTAs */}
            <motion.div
              variants={slideUp}
              className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4"
            >
              <Button
                asChild
                size="lg"
                className="bg-gold px-8 py-6 font-display text-base font-bold tracking-wider uppercase text-background-alt hover:bg-gold-light transition-all duration-200 shadow-[0_0_30px_rgba(232,184,75,0.35)] hover:scale-[1.02] justify-center"
                style={{ letterSpacing: "0.08em" }}
              >
                <Link href="/#contact" className="flex items-center justify-center gap-2">
                  Enquire Now
                  <ArrowRight size={16} />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-gold/30 bg-card/60 px-7 py-6 font-display text-base font-bold tracking-wider uppercase text-foreground hover:border-gold/60 hover:bg-gold/10 backdrop-blur-sm justify-center"
                style={{ letterSpacing: "0.08em" }}
              >
                <Link href="/#programs" className="flex items-center justify-center gap-2">
                  <Dumbbell size={16} className="text-gold" />
                  View Programs
                </Link>
              </Button>
            </motion.div>

            {/* Quick Stats Counter Strip */}
            <motion.div
              variants={slideUp}
              className="mt-10 grid grid-cols-3 gap-3 sm:gap-6 border-t border-gold/15 pt-6 w-full max-w-lg"
            >
              <div>
                <p className="font-display text-2xl sm:text-3xl font-black text-gold">
                  <CounterBadge text="300+" />
                </p>
                <p className="eyebrow mt-0.5 text-muted-foreground text-[9px] sm:text-[10px]">Lives Transformed</p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-black text-gold">
                  <CounterBadge text="30+" />
                </p>
                <p className="eyebrow mt-0.5 text-muted-foreground text-[9px] sm:text-[10px]">Imported Equipment</p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-black text-gold">
                  <CounterBadge text="500K+" />
                </p>
                <p className="eyebrow mt-0.5 text-muted-foreground text-[9px] sm:text-[10px]">Social Community</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column — Coach Dharun Solo Cutout & Visual Proof Card */}
          <motion.div
            className="lg:col-span-5 xl:col-span-5 relative flex flex-col items-center justify-center"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Glow backing */}
            <div className="absolute -inset-4 rounded-2xl bg-gradient-to-b from-gold/20 via-gold/5 to-transparent blur-2xl opacity-60" />

            {/* Coach Solo Image Card */}
            <div className="relative w-full max-w-md overflow-hidden rounded-xl border border-gold/30 bg-gradient-to-b from-card/90 to-background-alt/95 p-2 shadow-2xl backdrop-blur-md">
              
              {/* Image Frame */}
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-background-alt">
                <Image
                  src="/images/about/story.png"
                  alt="Coach Dharun — Founder & Head Coach at GYM NATION Trichy"
                  fill
                  sizes="(max-width: 768px) 100vw, 420px"
                  className="object-contain object-bottom transition-transform duration-700 hover:scale-105"
                  priority
                />
                
                {/* Dark gradient fade on bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-background-alt via-transparent to-transparent opacity-80" />

                {/* Floating Transformation Badge */}
                <div className="absolute top-3 right-3 rounded-lg border border-gold/40 bg-background-alt/90 px-3 py-1.5 shadow-lg backdrop-blur-md">
                  <div className="flex items-center gap-1.5">
                    <Trophy size={14} className="text-gold" />
                    <span className="font-display text-xs font-bold uppercase tracking-wider text-foreground">
                      Golden Boy of Trichy
                    </span>
                  </div>
                </div>

                {/* Floating Social Badge */}
                <div className="absolute bottom-16 left-3 rounded-lg border border-gold/30 bg-background-alt/90 px-3 py-1.5 shadow-lg backdrop-blur-md">
                  <p className="font-display text-xs font-bold uppercase text-gold">Coach Dharun</p>
                  <p className="text-[10px] text-muted-foreground">Founder &amp; Head Coach</p>
                </div>
              </div>

              {/* Bottom Card Summary */}
              <div className="p-4 pt-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-display text-base font-bold uppercase tracking-wide text-foreground">
                      Dharneshvar Vetrivelan
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Bishop Heber College Trainer · Myprotein India Partner
                    </p>
                  </div>
                  <Link
                    href="/#ourstory"
                    className="inline-flex size-8 items-center justify-center rounded-full bg-gold/10 text-gold hover:bg-gold hover:text-background-alt transition-colors"
                    aria-label="Read Coach Dharun's story"
                  >
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>

            {/* Floating Branch Pills below card */}
            <div className="mt-4 flex w-full max-w-md items-center justify-between gap-3">
              <div className="flex-1 rounded-md border border-gold/15 bg-card/80 p-2.5 text-center backdrop-blur-sm">
                <p className="text-[11px] font-bold text-foreground uppercase tracking-wider">KK Nagar</p>
                <p className="text-[10px] text-gold-muted">Biggest Gym in Area</p>
              </div>
              <div className="flex-1 rounded-md border border-gold/15 bg-card/80 p-2.5 text-center backdrop-blur-sm">
                <p className="text-[11px] font-bold text-foreground uppercase tracking-wider">Puthur Branch</p>
                <p className="text-[10px] text-gold-muted">Elite Training Facility</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
