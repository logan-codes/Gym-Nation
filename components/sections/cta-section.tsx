"use client"

import * as React from "react"
import { motion, useInView } from "framer-motion"
import { ArrowRight, Mail, Sparkles, CheckCircle2, ShieldCheck, Dumbbell, Apple, Trophy, Flame, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CounterBadge } from "@/components/ui/animated-counter"

export function CtaSection() {
  const ref = React.useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-10%" })
  const [email, setEmail] = React.useState("")
  const [isSubmitted, setIsSubmitted] = React.useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email.trim()) {
      setIsSubmitted(true)
    }
  }

  return (
    <section
      id="newsletter"
      ref={ref}
      className="relative overflow-hidden bg-background py-20 lg:py-28"
      aria-label="The Sunday Dispatch Newsletter"
    >
      {/* Glow aura */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(232,184,75,0.18),transparent)] pointer-events-none" />
      <div className="absolute top-1/2 left-1/4 size-96 bg-power-red/10 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 size-96 bg-gold/10 blur-[140px] pointer-events-none" />

      {/* Edge divider lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      <div className="mx-auto max-w-7xl px-6 lg:px-10 relative z-10">
        <div className="relative overflow-hidden rounded-3xl border-2 border-gold/35 bg-gradient-to-b from-card/95 via-card/75 to-background-alt p-8 sm:p-12 lg:p-16 shadow-[0_0_60px_rgba(0,0,0,0.85)]">
          
          {/* Decorative Corner Gold Accents */}
          <div className="absolute top-4 left-4 size-6 border-t-2 border-l-2 border-gold" />
          <div className="absolute top-4 right-4 size-6 border-t-2 border-r-2 border-gold" />
          <div className="absolute bottom-4 left-4 size-6 border-b-2 border-l-2 border-gold" />
          <div className="absolute bottom-4 right-4 size-6 border-b-2 border-r-2 border-gold" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Column — The Sunday Dispatch Copy */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 space-y-6"
            >
              {/* Eyebrow */}
              <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 backdrop-blur-md">
                <Sparkles size={14} className="text-gold" />
                <span className="font-display text-xs font-bold uppercase tracking-wider text-gold">
                  The Sunday Dispatch · Weekly Issue
                </span>
              </div>

              {/* Headline */}
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white leading-none">
                Master Fitness Science. <br />
                <span className="text-gold-gradient">Every Single Sunday.</span>
              </h2>

              {/* Subtitle */}
              <p className="font-sans text-base sm:text-lg text-muted-foreground max-w-xl">
                Join 500,000+ readers who receive Coach Dharun&apos;s weekly breakdowns: one evidence-based workout split, one nutrition blueprint, and one real client transformation.
              </p>

              {/* Form / Success State */}
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="rounded-2xl border border-gold/40 bg-gold/15 p-6 backdrop-blur-md"
                >
                  <div className="flex items-center gap-3.5">
                    <CheckCircle2 size={28} className="text-gold shrink-0" />
                    <div>
                      <p className="font-display text-lg font-bold uppercase text-foreground">
                        You&apos;re Officially on the List!
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        Your welcome masterclass guide is on its way. Expect the next issue this Sunday at 8:00 AM.
                      </p>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3 pt-2">
                  <div className="flex flex-col sm:flex-row gap-3">
                    <div className="relative flex-1">
                      <Mail
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gold-muted pointer-events-none"
                      />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email for free access..."
                        className="w-full rounded-xl border border-gold/30 bg-background-alt/90 py-4 pl-12 pr-4 font-sans text-sm text-foreground placeholder:text-muted-foreground focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
                      />
                    </div>
                    <Button
                      type="submit"
                      size="lg"
                      className="bg-gold text-background-alt font-display font-black uppercase tracking-wider text-xs sm:text-sm px-8 py-4 sm:py-6 hover:bg-gold-light transition-all shadow-[0_0_30px_rgba(232,184,75,0.4)] hover:scale-105 rounded-xl justify-center shrink-0"
                    >
                      <span>Join Sunday Dispatch</span>
                      <Send size={15} className="ml-2" />
                    </Button>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground pt-1">
                    <span className="flex items-center gap-1.5">
                      <ShieldCheck size={14} className="text-gold" />
                      Zero spam
                    </span>
                    <span>·</span>
                    <span>1-click unsubscribe</span>
                    <span>·</span>
                    <span>100% free forever</span>
                  </div>
                </form>
              )}

              {/* Key Trust Counters */}
              <div className="pt-4 border-t border-gold/15 flex items-center gap-6">
                <div>
                  <p className="font-display text-2xl font-black text-gold">
                    <CounterBadge text="500K+" />
                  </p>
                  <p className="eyebrow text-[10px] text-muted-foreground">Digital Reach</p>
                </div>
                <div className="h-8 w-px bg-gold/15" />
                <div>
                  <p className="font-display text-2xl font-black text-gold">
                    <CounterBadge text="300+" />
                  </p>
                  <p className="eyebrow text-[10px] text-muted-foreground">Published Cases</p>
                </div>
                <div className="h-8 w-px bg-gold/15" />
                <div>
                  <p className="font-display text-2xl font-black text-gold">
                    Every Sun
                  </p>
                  <p className="eyebrow text-[10px] text-muted-foreground">8:00 AM IST</p>
                </div>
              </div>
            </motion.div>

            {/* Right Column — Issue Preview Card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-5 relative"
            >
              <div className="relative rounded-2xl border border-gold/25 bg-background-alt/95 p-6 sm:p-8 backdrop-blur-xl shadow-2xl space-y-4">
                
                <div className="border-b border-gold/15 pb-4 flex items-center justify-between">
                  <div>
                    <span className="eyebrow text-gold">Sunday Dispatch Preview</span>
                    <h3 className="font-display text-lg font-bold uppercase text-foreground mt-0.5">
                      Inside The Next Issue
                    </h3>
                  </div>
                  <span className="rounded-full bg-gold/10 px-2.5 py-1 text-[10px] font-bold text-gold border border-gold/30">
                    Issue #142
                  </span>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="flex items-start gap-3 rounded-xl border border-gold/15 bg-card/60 p-3.5">
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-gold/10 text-gold border border-gold/30">
                      <Dumbbell size={16} />
                    </div>
                    <div>
                      <p className="font-display text-xs font-bold uppercase text-foreground">
                        The Quad Teardrop Protocol
                      </p>
                      <p className="text-muted-foreground mt-0.5">
                        Biomechanical leg extension angles for vastus medialis isolation.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 rounded-xl border border-gold/15 bg-card/60 p-3.5">
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                      <Apple size={16} />
                    </div>
                    <div>
                      <p className="font-display text-xs font-bold uppercase text-foreground">
                        High-Protein Indian Breakfasts
                      </p>
                      <p className="text-muted-foreground mt-0.5">
                        30g+ protein recipe templates using paneer, sprouts, and eggs.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 rounded-xl border border-gold/15 bg-card/60 p-3.5">
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-power-red/10 text-power-red border border-power-red/30">
                      <Trophy size={16} />
                    </div>
                    <div>
                      <p className="font-display text-xs font-bold uppercase text-foreground">
                        Case Breakdown: IT Worker Recomp
                      </p>
                      <p className="text-muted-foreground mt-0.5">
                        How 45-minute lunch workouts reversed a sedentary posture.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Author signoff */}
                <div className="border-t border-gold/15 pt-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-display text-xs font-bold uppercase text-gold">Coach Dharun</span>
                    <span className="text-muted-foreground text-[10px]">· The Golden Boy</span>
                  </div>
                  <span className="text-[10px] text-muted-foreground">Delivered Free</span>
                </div>

              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  )
}
