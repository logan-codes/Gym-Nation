"use client"

import { useRef } from "react"
import { motion, useInView, type Variants } from "framer-motion"
import { TrendingUp, Users } from "lucide-react"
import { YoutubeIcon, InstagramIcon } from "@/components/ui/social-icons"
import { SectionHeader } from "@/components/ui/section-header"

const stats = [
  {
    icon: Users,
    value: "500K+",
    label: "Combined Followers",
    platform: "across platforms",
  },
  {
    icon: YoutubeIcon,
    value: "2M+",
    label: "YouTube Views",
    platform: "and growing",
  },
  {
    icon: InstagramIcon,
    value: "320K",
    label: "Instagram Followers",
    platform: "@gymnation",
  },
  {
    icon: TrendingUp,
    value: "1,200+",
    label: "Lives Transformed",
    platform: "since 2018",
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
                eyebrow="The Coach"
                title="Your Trainer is a Creator First"
                id="about-heading"
              />
            </motion.div>

            {/* Pull quote */}
            <motion.blockquote
              initial={{ opacity: 0, x: -24 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1], delay: 0.15 }}
              className="mt-10 border-l-2 border-gold pl-6"
            >
              <p className="font-display text-2xl font-light italic leading-snug text-foreground/90 lg:text-3xl">
                &ldquo;I don&apos;t just coach bodies — I document
                transformations in real time, so every rep you take is part of
                a bigger story.&rdquo;
              </p>
              <footer className="mt-4">
                <p className="eyebrow text-gold-muted">
                  — Coach Dharun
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
                Starting in a 200 sq. ft. home gym in 2018, Coach Dharun turned
                a passion for progressive overload into one of India&apos;s
                most-followed fitness channels. The philosophy is simple:
                radical transparency about the process, zero shortcuts.
              </p>
              <p>
                Today, Gym Nation is the physical home of that community — a
                premium studio where every session is coached with the same
                precision Alex brings to the camera. Come in as an individual,
                leave as part of a movement.
              </p>
            </motion.div>

            {/* Credentials */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1], delay: 0.4 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              {[
                "NSCA Certified Strength Coach",
                "Precision Nutrition Level 2",
                "8+ Years Coaching",
                "100+ Competition Athletes",
              ].map((cred) => (
                <span
                  key={cred}
                  className="rounded-full border border-gold/20 px-3 py-1 font-sans text-xs text-gold-muted"
                >
                  {cred}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Right — stats grid */}
          <div>
            {/* Decorative asymmetric image placeholder */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
              className="relative mb-10 aspect-[4/5] overflow-hidden rounded-sm"
            >
              {/* Placeholder image — replace with actual owner photo */}
              <div
                className="absolute inset-0 flex items-end"
                style={{
                  background:
                    "linear-gradient(160deg, #12150E 0%, #0B0D08 40%, #B8860B22 100%)",
                }}
                aria-label="Owner photo placeholder"
              >
                <div className="absolute inset-0 border border-gold/10" />
                <div className="w-full border-t border-gold/20 bg-background-alt/80 p-6 backdrop-blur-sm">
                  <p className="font-display text-lg font-light text-foreground">
                    Coach Dharun
                  </p>
                  <p className="eyebrow text-gold-muted">
                    Coach · Content Creator
                  </p>
                </div>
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
