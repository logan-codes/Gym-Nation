"use client"

import { useRef } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion, useInView } from "framer-motion"
import { ArrowRight, Phone, MessageSquare, MapPin, Trophy, Dumbbell, Sparkles, CheckCircle2, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CounterBadge } from "@/components/ui/animated-counter"

export function CtaSection() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-10%" })

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-background-alt py-20 lg:py-28"
      aria-label="Join Gym Nation Trichy"
    >
      {/* Dynamic Background Glows & Iron Texture */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(232,184,75,0.18),transparent)] pointer-events-none" />
      <div className="absolute top-1/2 left-1/4 size-96 bg-power-red/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 size-96 bg-gold/10 blur-[130px] pointer-events-none" />

      {/* Subtle border lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      <div className="mx-auto max-w-7xl px-6 lg:px-10 relative z-10">
        <div className="relative overflow-hidden rounded-3xl border-2 border-gold/30 bg-gradient-to-b from-card/90 via-card/60 to-background-alt p-8 sm:p-12 lg:p-16 shadow-[0_0_50px_rgba(0,0,0,0.8)]">
          
          {/* Decorative Corner Gold Accents */}
          <div className="absolute top-4 left-4 size-6 border-t-2 border-l-2 border-gold" />
          <div className="absolute top-4 right-4 size-6 border-t-2 border-r-2 border-gold" />
          <div className="absolute bottom-4 left-4 size-6 border-b-2 border-l-2 border-gold" />
          <div className="absolute bottom-4 right-4 size-6 border-b-2 border-r-2 border-gold" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Content Column (7 cols) */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 space-y-6"
            >
              {/* Eyebrow Pill */}
              <div className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 backdrop-blur-md">
                <Sparkles size={14} className="text-gold" />
                <span className="font-display text-xs font-bold uppercase tracking-wider text-gold">
                  Start Your Transformation Today
                </span>
              </div>

              {/* Main Headline */}
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white leading-none">
                Claim Your Free <br />
                <span className="text-gold-gradient">Fitness Assessment</span>
              </h2>

              {/* Subtitle */}
              <p className="font-sans text-base sm:text-lg text-muted-foreground max-w-xl">
                Experience world-class imported equipment, certified 1-on-1 coaching by Coach Dharun, and scientifically proven nutrition guidance at KK Nagar &amp; Puthur.
              </p>

              {/* Value Points */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  "Free 1-on-1 Body Composition & Posture Analysis",
                  "Personalized Goal-Based Workout Roadmap",
                  "Access to 30+ Imported Biomechanical Machines",
                  "Nutrition Blueprint by Coach Dharun",
                ].map((point) => (
                  <div key={point} className="flex items-start gap-2.5">
                    <CheckCircle2 size={16} className="text-gold shrink-0 mt-0.5" />
                    <span className="font-sans text-xs sm:text-sm text-foreground/90 font-medium">
                      {point}
                    </span>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4 pt-4">
                <Button
                  asChild
                  size="lg"
                  className="bg-gold text-background-alt font-display font-black uppercase tracking-wider text-sm px-8 py-6 sm:py-7 hover:bg-gold-light transition-all shadow-[0_0_30px_rgba(232,184,75,0.4)] hover:scale-105 rounded-xl justify-center"
                >
                  <Link href="/book" className="flex items-center justify-center gap-2">
                    Book Free Trial Session
                    <ArrowRight size={16} />
                  </Link>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-gold/30 bg-card/80 px-6 py-6 sm:py-7 font-display text-sm font-bold tracking-wider uppercase text-foreground hover:border-gold hover:bg-gold/10 rounded-xl backdrop-blur-sm justify-center"
                >
                  <a href="tel:+917338775274" className="flex items-center justify-center gap-2">
                    <Phone size={15} className="text-gold" />
                    Call: +91 733 877 5274
                  </a>
                </Button>

                <Button
                  asChild
                  variant="ghost"
                  size="lg"
                  className="text-[#25D366] hover:bg-[#25D366]/10 px-4 py-5 sm:py-7 font-display text-xs font-bold uppercase tracking-wider justify-center"
                >
                  <a
                    href="https://wa.me/917338775274?text=Hi%20Coach%20Dharun,%20I%20want%20to%20join%20Gym%20Nation%20Trichy!"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2"
                  >
                    <MessageSquare size={16} />
                    WhatsApp Coach
                  </a>
                </Button>
              </div>
            </motion.div>

            {/* Right Card / Badge Column (5 cols) */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-5 relative"
            >
              <div className="relative rounded-2xl border border-gold/25 bg-background-alt/95 p-6 sm:p-8 backdrop-blur-xl shadow-2xl space-y-6">
                
                {/* Branch selector info */}
                <div className="border-b border-gold/15 pb-5">
                  <span className="eyebrow text-gold">Choose Your Nearest Location</span>
                  <div className="mt-3 space-y-3">
                    <a
                      href="https://www.google.com/maps/place/GYM+NATION+TRICHY/@10.7625443,78.6808598,16.82z"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-start gap-3 rounded-lg border border-gold/15 bg-card/60 p-3 transition-all hover:border-gold hover:bg-gold/10"
                    >
                      <MapPin size={18} className="text-gold shrink-0 mt-0.5" />
                      <div>
                        <p className="font-display text-sm font-bold uppercase text-foreground group-hover:text-gold transition-colors">
                          KK Nagar Main Branch
                        </p>
                        <p className="font-sans text-xs text-muted-foreground">
                          Biggest Gym in KK Nagar · Mon-Sat 5:30 AM – 10:00 PM
                        </p>
                      </div>
                    </a>

                    <a
                      href="https://maps.app.goo.gl/3AmBsAZuPhnzCVQm9"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-start gap-3 rounded-lg border border-gold/15 bg-card/60 p-3 transition-all hover:border-gold hover:bg-gold/10"
                    >
                      <MapPin size={18} className="text-gold shrink-0 mt-0.5" />
                      <div>
                        <p className="font-display text-sm font-bold uppercase text-foreground group-hover:text-gold transition-colors">
                          Puthur Branch
                        </p>
                        <p className="font-sans text-xs text-muted-foreground">
                          High-Performance Strength Facility · Near Bishop Heber
                        </p>
                      </div>
                    </a>
                  </div>
                </div>

                {/* Trust Metrics Badge */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-lg border border-gold/15 bg-card/40 p-3 text-center">
                    <p className="font-display text-2xl font-black text-gold">
                      <CounterBadge text="300+" />
                    </p>
                    <p className="eyebrow text-[10px] text-muted-foreground mt-0.5">
                      Transformations
                    </p>
                  </div>
                  <div className="rounded-lg border border-gold/15 bg-card/40 p-3 text-center">
                    <p className="font-display text-2xl font-black text-gold">
                      <CounterBadge text="30+" />
                    </p>
                    <p className="eyebrow text-[10px] text-muted-foreground mt-0.5">
                      Imported Machines
                    </p>
                  </div>
                </div>

                {/* Coach Guarantee note */}
                <div className="flex items-center gap-2 text-xs text-muted-foreground pt-1">
                  <ShieldCheck size={16} className="text-gold shrink-0" />
                  <span>No pushy sales · Direct consultation with certified trainers</span>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  )
}
