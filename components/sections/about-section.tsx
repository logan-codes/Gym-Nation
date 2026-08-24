"use client"

import { useRef } from "react"
import Image from "next/image"
import { motion, useInView, type Variants } from "framer-motion"
import { TrendingUp, Users } from "lucide-react"
import { YoutubeIcon, InstagramIcon } from "@/components/ui/social-icons"
import { SectionHeader } from "@/components/ui/section-header"

const stats = [
  {
    icon: Users,
    value: "300+",
    label: "Lives Transformed",
    platform: "Trichy & counting",
  },
  {
    icon: TrendingUp,
    value: "2",
    label: "Branches in Trichy",
    platform: "KK Nagar & Puthur",
  },
  {
    icon: InstagramIcon,
    value: "4.4★",
    label: "Google Rating",
    platform: "@gymnation_trichy",
  },
  {
    icon: YoutubeIcon,
    value: "5 AM",
    label: "Opens Every Day",
    platform: "Mon–Sun",
  },
]

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] as const, delay: i * 0.12 },
  }),
}

export function AboutSection() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-15%" })

  return (
    <section
      id="about"
      ref={ref}
      className="section-pad bg-background"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Grid: bio left, stats right */}
        <div className="grid items-start gap-16 lg:grid-cols-2 lg:gap-24">
          {/* Left — editorial bio */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <SectionHeader
              eyebrow="About GYM NATION"
              title="The Gym That Delivers Results."
              id="about-heading"
            />
            {/* Iron accent bar */}
            <div className="mt-3 iron-rule" aria-hidden="true" />
          </motion.div>

          {/* Pull quote — bold, gym-poster style */}
          <motion.blockquote
            initial={{ opacity: 0, x: -24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1], delay: 0.15 }}
            className="mt-10 border-l-4 border-gold pl-6"
          >
            <p className="font-display text-2xl font-black uppercase leading-tight text-foreground lg:text-3xl">
              &ldquo;We don&apos;t just promise results — we prove them. Over 300 lives transformed in Trichy.&rdquo;
            </p>
            <footer className="mt-4">
              <p className="eyebrow text-gold-muted">
                — GYM NATION · Tiruchirappalli&apos;s Leading Fitness Center
              </p>
            </footer>
          </motion.blockquote>

          {/* Bio paragraphs */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1], delay: 0.28 }}
            className="mt-8 space-y-4 font-sans text-base leading-relaxed text-muted-foreground"
          >
            <p>
              <strong className="text-foreground">GYM NATION</strong> is the leading gym and fitness center in Trichy (Tiruchirappalli), Tamil Nadu. With expert personal trainers, modern equipment, and proven programs — we deliver real, lasting transformations for over 300 members.
            </p>
            <p>
              Two full-equipped branches in <strong className="text-foreground">KK Nagar</strong> and <strong className="text-foreground">Puthur</strong>. Programs include strength training, cardio, body transformation, yoga, and 1-on-1 personal training. Open 7 days a week, from 5 AM.
            </p>
          </motion.div>

          {/* Features */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1], delay: 0.4 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            {[
              "Expert Personal Trainers",
              "Strength Training",
              "Body Transformation",
              "Cardio & Yoga",
              "90-Day Fat-to-Fit Program",
              "Certified Coaches",
            ].map((cred) => (
              <span
                key={cred}
                className="rounded-sm border border-gold/25 px-3 py-1.5 font-display text-xs font-bold uppercase tracking-wider text-gold-muted"
              >
                {cred}
              </span>
            ))}
            </motion.div>
          </div>

          {/* Right — stats grid */}
          <div>
            {/* Coach Dharun & Gym Nation photo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
              className="group relative mb-10 aspect-[4/5] overflow-hidden rounded-sm border border-gold/20"
            >
              <Image
                src="/images/about/aboutGym.jpg"
                alt="Coach Dharun at GYM NATION Trichy"
                fill
                sizes="(max-width: 768px) 100vw, 500px"
                className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background-alt via-background-alt/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 border-t border-gold/20 bg-background-alt/80 p-6 backdrop-blur-sm">
                <p className="font-display text-xl font-bold uppercase tracking-wider text-foreground">
                  Coach Dharun
                </p>
                <p className="eyebrow text-gold">
                  Founder &amp; Head Coach · GYM NATION Trichy
                </p>
              </div>
            </motion.div>

            {/* Platform stats */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map(({ icon: Icon, value, label, platform }, i) => (
                <motion.div
                  key={label}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  animate={isInView ? "visible" : "hidden"}
                  className="group rounded-sm border border-gold/10 bg-card p-5 transition-all duration-300 gold-glow-hover"
                >
                  <Icon
                    size={16}
                    className="mb-3 text-gold-muted"
                    aria-hidden="true"
                  />
                  <p className="font-display text-3xl font-light text-gold-gradient">
                    {value}
                  </p>
                  <p className="mt-1 font-sans text-sm text-foreground">
                    {label}
                  </p>
                  <p className="eyebrow mt-0.5 text-muted-foreground/70">
                    {platform}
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
