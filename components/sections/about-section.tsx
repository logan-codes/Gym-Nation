"use client"

import { useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, useInView, type Variants } from "framer-motion"
import { Award, Dumbbell, Flame, Trophy, Users, ShieldCheck, ArrowRight, BookOpen, Sparkles } from "lucide-react"
import { InstagramIcon } from "@/components/ui/social-icons"
import { Button } from "@/components/ui/button"
import { CounterBadge } from "@/components/ui/animated-counter"

const milestones = [
  {
    year: "2018",
    title: "Bishop Heber College Coach",
    description: "Trained collegiate athletes and faculty with biomechanics-first protocols.",
  },
  {
    year: "2020",
    title: "Gym Nation Founded",
    description: "Built Trichy's most equipped strength facility in KK Nagar & Puthur.",
  },
  {
    year: "2023",
    title: "National Brand Partnerships",
    description: "Official sponsored athlete & educator for Myprotein India and FuelOne.",
  },
  {
    year: "2026",
    title: "500K+ Digital Community",
    description: "Publishing weekly evidence-based fitness journals and transformation guides.",
  },
]

const partners = [
  "Myprotein India Partner",
  "FuelOne Official Athlete",
  "The Dr Choice Partner",
  "Head Coach at Gym Nation",
]

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1], delay: i * 0.1 },
  }),
}

export function AboutSection() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-10%" })

  return (
    <section
      id="about"
      ref={ref}
      className="section-pad bg-background relative overflow-hidden"
      aria-labelledby="about-heading"
    >
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-gold/5 blur-[140px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 lg:px-10 relative z-10">
        
        {/* Grid: Story Left, Portrait & Timeline Right */}
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          
          {/* Left Column — Founder Voice & Editorial Bio */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-2 mb-3">
                <Flame size={15} className="text-gold fill-current" />
                <p className="eyebrow text-gold">The Mind Behind the Method</p>
              </div>
              <h2
                id="about-heading"
                className="font-display text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-foreground leading-[0.96]"
              >
                Meet Coach Dharun <br />
                <span className="text-gold-shimmer">— The Golden Boy of Trichy</span>
              </h2>
              <div className="mt-4 iron-rule" aria-hidden="true" />
            </motion.div>

            {/* Editorial Quote */}
            <motion.blockquote
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="border-l-4 border-gold pl-5 bg-card/60 py-4 rounded-r-xl shadow-sm backdrop-blur-sm"
            >
              <p className="font-display text-xl sm:text-2xl font-bold uppercase leading-snug text-foreground/95">
                &ldquo;I believe fitness is a science, not a sacrifice. That&apos;s why I write and teach.&rdquo;
              </p>
              <footer className="mt-2">
                <p className="eyebrow text-gold-muted">
                  — Dharneshvar Vetrivelan (Coach Dharun)
                </p>
              </footer>
            </motion.blockquote>

            {/* Bio Narrative */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.25 }}
              className="space-y-4 font-sans text-base leading-relaxed text-muted-foreground"
            >
              <p>
                <strong className="text-foreground">Dharneshvar Vetrivelan</strong>, known widely across Tamil Nadu as <strong className="text-gold">Coach Dharun</strong>, is a fitness author, transformation coach, and biomechanics educator dedicated to debunking fitness myths.
              </p>
              <p>
                After coaching student athletes at <strong className="text-foreground">Bishop Heber College</strong>, he went on to build a digital community of over <strong className="text-foreground">500,000 followers</strong> on Instagram and publish dozens of evidence-based training breakdowns.
              </p>
              <p>
                His mission is radical transparency: showing the exact calories, sets, reps, and timelines behind real client results without selling false promises or unsafe shortcuts.
              </p>
            </motion.div>

            {/* Credentials Row */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.35 }}
              className="pt-4 border-t border-gold/15"
            >
              <p className="eyebrow text-foreground/70 mb-3 flex items-center gap-1.5">
                <Award size={14} className="text-gold" />
                Verified Partnerships &amp; Credentials
              </p>
              <div className="flex flex-wrap gap-2.5">
                {partners.map((partner) => (
                  <span
                    key={partner}
                    className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-card px-3.5 py-1.5 font-display text-xs font-bold uppercase tracking-wider text-gold shadow-sm"
                  >
                    <ShieldCheck size={13} className="text-gold-muted" />
                    {partner}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.45 }}
              className="pt-2 flex flex-wrap items-center gap-4"
            >
              <Button asChild className="bg-gold px-7 py-6 font-display font-bold uppercase tracking-wider text-xs text-background-alt hover:bg-gold-light shadow-md">
                <Link href="/#articles">
                  Read My Guides
                  <ArrowRight size={14} className="ml-1.5" />
                </Link>
              </Button>
              <Button asChild variant="outline" className="border-gold/30 px-6 py-6 font-display uppercase tracking-wider text-xs text-foreground hover:border-gold hover:bg-gold/10">
                <a
                  href="https://www.instagram.com/powerhouse_of_coachdharun/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Follow on Instagram
                </a>
              </Button>
            </motion.div>
          </div>

          {/* Right Column — Photo Card & Career Timeline */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Solo Portrait Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="group relative overflow-hidden rounded-2xl border-2 border-gold/30 bg-card shadow-2xl"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-background-alt">
                <Image
                  src="/images/about/ourstory.jpg"
                  alt="Coach Dharun — The Golden Boy of Trichy"
                  fill
                  sizes="(max-width: 768px) 100vw, 500px"
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  priority
                />
                
                {/* Dark gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background-alt via-transparent to-transparent opacity-80" />

                {/* Top Badge */}
                <div className="absolute top-4 left-4 rounded-full bg-background-alt/90 px-3.5 py-1 border border-gold/40 backdrop-blur-md">
                  <p className="font-display text-xs font-bold uppercase tracking-wider text-gold">
                    Coach Dharun
                  </p>
                </div>
              </div>

              {/* Bottom Card Strip */}
              <div className="border-t border-gold/20 bg-background-alt/95 p-5 backdrop-blur-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-display text-lg font-bold uppercase tracking-wide text-foreground">
                      Dharneshvar Vetrivelan
                    </p>
                    <p className="eyebrow text-gold text-[10px]">
                      Fitness Author · Transformation Coach
                    </p>
                  </div>
                  <span className="rounded-full bg-gold/10 px-3 py-1 text-xs font-bold text-gold border border-gold/30">
                    500K+
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Career Timeline */}
            <div className="rounded-2xl border border-gold/20 bg-card/70 p-6 backdrop-blur-md space-y-4">
              <p className="font-display text-xs font-bold uppercase tracking-wider text-gold flex items-center gap-1.5">
                <Sparkles size={13} />
                Coaching Journey &amp; Milestones
              </p>
              <div className="space-y-3">
                {milestones.map((m) => (
                  <div key={m.year} className="flex items-start gap-3 border-l-2 border-gold/30 pl-3.5 py-1">
                    <span className="font-mono text-xs font-bold text-gold shrink-0">{m.year}</span>
                    <div>
                      <p className="font-display text-xs font-bold uppercase text-foreground">{m.title}</p>
                      <p className="text-[11px] text-muted-foreground">{m.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  )
}
