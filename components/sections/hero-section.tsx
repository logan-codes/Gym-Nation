"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, type Variants } from "framer-motion"
import { ArrowRight, BookOpen, Sparkles, Trophy, Flame, CheckCircle2, TrendingUp } from "lucide-react"
import { InstagramIcon } from "@/components/ui/social-icons"
import { Button } from "@/components/ui/button"
import { CounterBadge } from "@/components/ui/animated-counter"

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
}

const slideUp: Variants = {
  hidden: { opacity: 0, y: 30 },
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
      className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-background-alt pt-24 pb-16 lg:pt-28 lg:pb-24"
      aria-label="Editorial Hero"
    >
      {/* ── Atmospheric Ambient Lighting & Grid ───────────────────────── */}
      <div className="absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 h-full w-full object-cover scale-105 opacity-25 filter brightness-[0.6] contrast-[1.2]"
        >
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>

        {/* Multi-layered cinematic gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-background-alt via-background-alt/90 to-background-alt/95" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background-alt/90" />
        
        {/* Golden Radial Aura */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 70% 60% at 50% 35%, rgba(232, 184, 75, 0.12) 0%, transparent 70%)",
          }}
        />

        {/* Subtle Athletic Grid Lines */}
        <div
          className="absolute inset-0 opacity-[0.03]"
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
          
          {/* Left Column — Editorial Copy & Action Deck */}
          <motion.div
            className="lg:col-span-7 xl:col-span-7 flex flex-col items-start"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Top Eyebrow Badges */}
            <motion.div variants={slideUp} className="flex flex-wrap items-center gap-2.5 mb-6">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-gold backdrop-blur-md shadow-sm">
                <Flame size={13} className="text-gold fill-current" />
                The Golden Boy of Trichy
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1 text-xs text-muted-foreground backdrop-blur-md">
                <Sparkles size={12} className="text-gold" />
                Fitness Author &amp; Transformation Coach
              </span>
            </motion.div>

            {/* Main Editorial Headline */}
            <motion.h1
              variants={slideUp}
              className="font-display font-black uppercase tracking-tight text-foreground text-left"
              style={{
                fontSize: "clamp(2.75rem, 7vw, 5.75rem)",
                lineHeight: 0.95,
              }}
            >
              <span className="block text-foreground">THE SCIENCE OF</span>
              <span className="block text-gold-shimmer">UNSTOPPABLE</span>
              <span className="block text-foreground">PHYSIQUES.</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={slideUp}
              className="mt-6 max-w-xl font-sans text-base leading-relaxed text-foreground/80 sm:text-lg text-left"
            >
              No bro-science, no gatekeeping. Proven muscle-building frameworks, fat-loss mathematics, and documented client transformations by <span className="text-gold font-semibold">Dharneshvar Vetrivelan</span>.
            </motion.p>

            {/* Core Values Checklist */}
            <motion.div variants={slideUp} className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-foreground/80">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 size={14} className="text-gold" />
                <span>Evidence-Based Training</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 size={14} className="text-gold" />
                <span>Zero Crash Diets</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 size={14} className="text-gold" />
                <span>100% Free Knowledge Base</span>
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
                className="bg-gold px-8 py-6 font-display text-base font-bold tracking-wider uppercase text-background-alt hover:bg-gold-light transition-all duration-200 shadow-[0_0_30px_rgba(232,184,75,0.35)] hover:scale-105 justify-center"
                style={{ letterSpacing: "0.08em" }}
              >
                <Link href="/#articles" className="flex items-center justify-center gap-2">
                  <BookOpen size={16} />
                  Read Latest Articles
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-gold/30 bg-card/60 px-7 py-6 font-display text-base font-bold tracking-wider uppercase text-foreground hover:border-gold/60 hover:bg-gold/10 backdrop-blur-sm justify-center"
                style={{ letterSpacing: "0.08em" }}
              >
                <a
                  href="https://www.instagram.com/powerhouse_of_coachdharun/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2"
                >
                  <InstagramIcon className="size-4 text-gold" />
                  Follow on Instagram
                </a>
              </Button>
            </motion.div>

            {/* Stats Counter Strip */}
            <motion.div
              variants={slideUp}
              className="mt-10 grid grid-cols-3 gap-3 sm:gap-6 border-t border-gold/15 pt-6 w-full max-w-lg"
            >
              <div>
                <p className="font-display text-2xl sm:text-3xl font-black text-gold">
                  <CounterBadge text="300+" />
                </p>
                <p className="eyebrow mt-0.5 text-muted-foreground text-[9px] sm:text-[10px]">Case Studies</p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-black text-gold">
                  <CounterBadge text="500K+" />
                </p>
                <p className="eyebrow mt-0.5 text-muted-foreground text-[9px] sm:text-[10px]">Instagram Community</p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-black text-gold">
                  <CounterBadge text="8+" />
                </p>
                <p className="eyebrow mt-0.5 text-muted-foreground text-[9px] sm:text-[10px]">Years Coaching</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column — Author Feature Card */}
          <motion.div
            className="lg:col-span-5 xl:col-span-5 relative flex flex-col items-center justify-center"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Glow backing */}
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-b from-gold/25 via-gold/5 to-transparent blur-2xl opacity-70" />

            {/* Author Showcase Card */}
            <div className="relative w-full max-w-md overflow-hidden rounded-2xl border-2 border-gold/30 bg-gradient-to-b from-card/95 to-background-alt/95 p-3 shadow-2xl backdrop-blur-md">
              
              {/* Photo Frame */}
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-background-alt">
                <Image
                  src="/images/about/story.png"
                  alt="Coach Dharun — The Golden Boy of Trichy"
                  fill
                  sizes="(max-width: 768px) 100vw, 420px"
                  className="object-contain object-bottom transition-transform duration-700 hover:scale-105"
                  priority
                />
                
                {/* Gradient vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-background-alt via-transparent to-transparent opacity-85" />

                {/* Golden Boy Floating Badge */}
                <div className="absolute top-3 right-3 rounded-full border border-gold/50 bg-background-alt/90 px-3 py-1.5 shadow-lg backdrop-blur-md">
                  <div className="flex items-center gap-1.5">
                    <Trophy size={13} className="text-gold" />
                    <span className="font-display text-[11px] font-bold uppercase tracking-wider text-foreground">
                      Golden Boy of Trichy
                    </span>
                  </div>
                </div>

                {/* Verified Author Badge */}
                <div className="absolute bottom-4 left-3 rounded-lg border border-gold/30 bg-background-alt/90 px-3 py-1.5 shadow-lg backdrop-blur-md">
                  <p className="font-display text-xs font-bold uppercase text-gold">Coach Dharun</p>
                  <p className="text-[10px] text-muted-foreground">Fitness Author &amp; Coach</p>
                </div>
              </div>

              {/* Bottom Card Summary Strip */}
              <div className="p-4 pt-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-display text-base font-bold uppercase tracking-wide text-foreground">
                      Dharneshvar Vetrivelan
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Partner: Myprotein India · FuelOne · The Dr Choice
                    </p>
                  </div>
                  <Link
                    href="/#about"
                    className="inline-flex size-8 items-center justify-center rounded-full bg-gold/10 text-gold hover:bg-gold hover:text-background-alt transition-colors"
                    aria-label="Read Coach Dharun's story"
                  >
                    <ArrowRight size={14} />
                  </Link>
                </div>

                {/* Direct Instagram handle link */}
                <a
                  href="https://www.instagram.com/powerhouse_of_coachdharun/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 flex items-center justify-between rounded-lg border border-gold/20 bg-gold/5 px-3 py-2 text-xs text-muted-foreground hover:border-gold/40 hover:text-gold transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <InstagramIcon className="size-3.5 text-gold" />
                    <span className="font-mono">@powerhouse_of_coachdharun</span>
                  </div>
                  <span className="text-[10px] uppercase font-bold text-gold">500K+ Followers</span>
                </a>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
