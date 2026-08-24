"use client"

import { useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, useInView, type Variants } from "framer-motion"
import { Award, Dumbbell, Flame, Trophy, Users, ShieldCheck, ArrowRight } from "lucide-react"
import { YoutubeIcon, InstagramIcon } from "@/components/ui/social-icons"
import { SectionHeader } from "@/components/ui/section-header"
import { Button } from "@/components/ui/button"
import { CounterBadge } from "@/components/ui/animated-counter"

const stats = [
  {
    icon: Users,
    value: "300+",
    label: "Lives Transformed",
    detail: "Documented in Trichy",
  },
  {
    icon: Dumbbell,
    value: "30+",
    label: "Imported Equipment",
    detail: "KK Nagar & Puthur",
  },
  {
    icon: InstagramIcon,
    value: "500K+",
    label: "Social Followers",
    detail: "Millions of views",
  },
  {
    icon: Trophy,
    value: "2",
    label: "Branches in Trichy",
    detail: "KK Nagar (Biggest) & Puthur",
  },
]

const partners = [
  "Myprotein India",
  "FuelOne",
  "The Dr Choice",
  "Bishop Heber College (Ex-Trainer)",
]

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.25, 0.1, 0.25, 1] as const, delay: i * 0.1 },
  }),
}

export function AboutSection() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-12%" })

  return (
    <section
      id="ourstory"
      ref={ref}
      className="section-pad bg-background"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        
        {/* Grid: Bio Left, Solo Trainer Visual Right */}
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          
          {/* Left Column — Founder & Story */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <div className="flex items-center gap-2 mb-3">
                <Flame size={15} className="text-power-red" />
                <p className="eyebrow text-gold">Our Story &amp; Founder</p>
              </div>
              <h2
                id="about-heading"
                className="font-display text-4xl font-black uppercase tracking-tight text-foreground sm:text-5xl lg:text-6xl leading-[0.96]"
              >
                Meet Coach Dharun <br />
                <span className="text-gold-shimmer">— The Golden Boy of Trichy</span>
              </h2>
              <div className="mt-4 iron-rule" aria-hidden="true" />
            </motion.div>

            {/* Quote */}
            <motion.blockquote
              initial={{ opacity: 0, x: -24 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1], delay: 0.15 }}
              className="mt-8 border-l-4 border-gold pl-5 bg-card/40 py-3 rounded-r-sm"
            >
              <p className="font-display text-xl font-bold uppercase leading-snug text-foreground/90 lg:text-2xl">
                &ldquo;My mission is simple — make Trichy healthier, stronger, and unstoppable.&rdquo;
              </p>
              <footer className="mt-2">
                <p className="eyebrow text-gold-muted">
                  — Dharneshvar Vetrivelan (Coach Dharun), Founder &amp; Head Coach
                </p>
              </footer>
            </motion.blockquote>

            {/* Bio paragraphs from old site */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1], delay: 0.25 }}
              className="mt-6 space-y-4 font-sans text-base leading-relaxed text-muted-foreground"
            >
              <p>
                <strong className="text-foreground">Dharneshvar Vetrivelan</strong>, widely known across Tamil Nadu as <strong className="text-gold">Coach Dharun</strong>, is the founder of <strong className="text-foreground">Gym Nation Trichy</strong> — home to the biggest gym in KK Nagar and an elite branch in Puthur.
              </p>
              <p>
                With a background as a dedicated <strong className="text-foreground">Gym Trainer at Bishop Heber College</strong>, Coach Dharun has committed his career to transforming Trichy&apos;s fitness culture through science-backed training, progressive overload, and disciplined nutrition.
              </p>
              <p>
                Under his direct mentorship, Gym Nation has achieved <strong className="text-foreground">300+ documented transformations</strong>. His digital community of <strong className="text-foreground">500,000+ followers</strong> and millions of video views makes him one of Tamil Nadu&apos;s most trusted fitness creators.
              </p>
            </motion.div>

            {/* Official Partnerships / Sponsor Tags */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.35 }}
              className="mt-8 pt-6 border-t border-gold/15"
            >
              <p className="eyebrow text-foreground/70 mb-3 flex items-center gap-1.5">
                <Award size={14} className="text-gold" />
                Trusted Partnerships &amp; Credentials
              </p>
              <div className="flex flex-wrap gap-2.5">
                {partners.map((partner) => (
                  <span
                    key={partner}
                    className="inline-flex items-center gap-1.5 rounded-sm border border-gold/30 bg-card px-3 py-1.5 font-display text-xs font-bold uppercase tracking-wider text-gold shadow-sm"
                  >
                    <ShieldCheck size={12} className="text-gold-muted" />
                    {partner}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Action buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.45 }}
              className="mt-8 flex items-center gap-4"
            >
              <Button asChild className="bg-gold font-display font-bold uppercase tracking-wider text-background-alt hover:bg-gold-light">
                <Link href="/#contact">
                  Train With Coach Dharun
                  <ArrowRight size={15} className="ml-1.5" />
                </Link>
              </Button>
              <Button asChild variant="outline" className="border-gold/25 font-display uppercase tracking-wider text-foreground hover:border-gold/50 hover:bg-gold/5">
                <Link href="/#content">
                  Watch Training Videos
                </Link>
              </Button>
            </motion.div>
          </div>

          {/* Right Column — Solo Trainer Photo & Stats */}
          <div className="lg:col-span-5 flex flex-col items-center">
            
            {/* Solo Trainer Photo Card from Old Site */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1], delay: 0.2 }}
              className="group relative w-full overflow-hidden rounded-lg border border-gold/25 bg-card shadow-2xl"
            >
              {/* Photo */}
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-background-alt">
                <Image
                  src="/images/about/ourstory.jpg"
                  alt="Coach Dharun — Founder of GYM NATION Trichy"
                  fill
                  sizes="(max-width: 768px) 100vw, 500px"
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  priority
                />
                
                {/* Vignette overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background-alt/95 via-transparent to-background-alt/20" />
                
                {/* Top Badge */}
                <div className="absolute top-4 left-4 rounded-sm bg-background-alt/85 px-3 py-1 border border-gold/30 backdrop-blur-md">
                  <p className="font-display text-xs font-bold uppercase tracking-wider text-gold">
                    Coach Dharun
                  </p>
                </div>
              </div>

              {/* Bottom Card Strip */}
              <div className="border-t border-gold/20 bg-background-alt/90 p-5 backdrop-blur-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-display text-xl font-bold uppercase tracking-wide text-foreground">
                      Dharneshvar Vetrivelan
                    </p>
                    <p className="eyebrow text-gold">
                      The Golden Boy of Trichy
                    </p>
                  </div>
                  <span className="rounded-full bg-gold/10 px-3 py-1 text-xs font-semibold text-gold border border-gold/20">
                    Founder
                  </span>
                </div>
              </div>
            </motion.div>

            {/* 4 Platform Stats below Trainer Photo */}
            <div className="mt-6 grid grid-cols-2 gap-3 w-full">
              {stats.map(({ icon: Icon, value, label, detail }, i) => (
                <motion.div
                  key={label}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  animate={isInView ? "visible" : "hidden"}
                  className="rounded-sm border border-gold/15 bg-card/70 p-4 transition-all duration-300 hover:border-gold/40 hover:bg-card gold-glow-hover"
                >
                  <Icon
                    size={18}
                    className="mb-2 text-gold"
                    aria-hidden="true"
                  />
                  <p className="font-display text-2xl font-black text-gold">
                    <CounterBadge text={value} />
                  </p>
                  <p className="font-sans text-xs font-semibold text-foreground">
                    {label}
                  </p>
                  <p className="text-[11px] text-muted-foreground mt-0.5">
                    {detail}
                  </p>
                </motion.div>
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  )
}
