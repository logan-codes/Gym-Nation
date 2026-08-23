"use client"

import { useRef } from "react"
import { motion, useInView, type Variants } from "framer-motion"
import { Clock, Users, Zap, ArrowRight } from "lucide-react"
import { SectionHeader } from "@/components/ui/section-header"
import { Button } from "@/components/ui/button"
import Link from "next/link"

// TODO: Update program details in docs/CONTENT.md
const programs = [
  {
    id: "strength",
    eyebrow: "Foundation",
    name: "Strength & Conditioning",
    description:
      "Build the base that elite athletes rely on. Progressive overload, movement pattern mastery, and periodised programming tailored to your goals.",
    duration: "12 weeks",
    groupSize: "1-on-1",
    level: "All levels",
    highlight: true,
  },
  {
    id: "body-recomp",
    eyebrow: "Transformation",
    name: "Body Recomposition",
    description:
      "Simultaneous fat loss and muscle gain using Coach Dharun&apos;s signature dual-phase nutrition and training protocol.",
    duration: "16 weeks",
    groupSize: "Small group (6)",
    level: "Intermediate",
    highlight: false,
  },
  {
    id: "online",
    eyebrow: "Remote",
    name: "Online Coaching",
    description:
      "The full Gym Nation experience, anywhere in the world. Custom programming, weekly check-ins, and direct coach access.",
    duration: "Ongoing",
    groupSize: "Remote 1-on-1",
    level: "All levels",
    highlight: false,
  },
  {
    id: "group",
    eyebrow: "Community",
    name: "Group Classes",
    description:
      "High-intensity, expertly programmed group sessions with the Gym Nation community. The energy is unmatched.",
    duration: "Per session",
    groupSize: "Up to 15",
    level: "All levels",
    highlight: false,
  },
  {
    id: "athlete",
    eyebrow: "Elite",
    name: "Competition Prep",
    description:
      "For those stepping on stage. Peak-week precision, posing coaching, and the support structure needed to compete at your best.",
    duration: "20+ weeks",
    groupSize: "Strictly 1-on-1",
    level: "Advanced",
    highlight: false,
  },
  {
    id: "nutrition",
    eyebrow: "Nutrition",
    name: "Nutrition Consulting",
    description:
      "Evidence-based nutrition coaching with no fad diets. Sustainable, flexible, and built around your life.",
    duration: "3–6 months",
    groupSize: "1-on-1",
    level: "All levels",
    highlight: false,
  },
]

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.25, 0.1, 0.25, 1] as const, delay: i * 0.09 },
  }),
}

export function ProgramsSection() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-10%" })

  return (
    <section
      id="programs"
      ref={ref}
      className="section-pad bg-background"
      aria-labelledby="programs-heading"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeader
          eyebrow="Programs & Services"
          title="Choose Your Battlefield"
          subtitle="Every program is built around one truth: results come from intelligent training and brutal consistency."
          id="programs-heading"
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {programs.map(
            (
              { id, eyebrow, name, description, duration, groupSize, level, highlight },
              i,
            ) => (
              <motion.article
                key={id}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                className={`group relative flex flex-col rounded-sm border p-6 transition-all duration-300 ${
                  highlight
                    ? "border-gold/40 bg-card gold-glow"
                    : "border-gold/10 bg-card gold-glow-hover"
                }`}
                aria-label={`${name} program`}
              >
                {highlight && (
                  <div className="absolute -top-px left-6 right-6 h-px bg-gold-gradient" />
                )}

                <p className="eyebrow text-gold-muted">{eyebrow}</p>
                <h3 className="mt-2 font-display text-2xl font-black uppercase leading-tight text-foreground">
                  {name}
                </h3>
                <p
                  className="mt-3 font-sans text-sm leading-relaxed text-muted-foreground"
                  dangerouslySetInnerHTML={{ __html: description }}
                />

                <dl className="mt-6 flex flex-wrap gap-4 border-t border-gold/10 pt-5">
                  <div className="flex items-center gap-2">
                    <Clock size={13} className="text-gold-muted" aria-hidden="true" />
                    <dt className="sr-only">Duration</dt>
                    <dd className="font-sans text-xs text-muted-foreground">{duration}</dd>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users size={13} className="text-gold-muted" aria-hidden="true" />
                    <dt className="sr-only">Group size</dt>
                    <dd className="font-sans text-xs text-muted-foreground">{groupSize}</dd>
                  </div>
                  <div className="flex items-center gap-2">
                    <Zap size={13} className="text-gold-muted" aria-hidden="true" />
                    <dt className="sr-only">Level</dt>
                    <dd className="font-sans text-xs text-muted-foreground">{level}</dd>
                  </div>
                </dl>

                <div className="mt-5">
                  <Button
                    asChild
                    variant="ghost"
                    className="group/btn -ml-2 px-2 py-1 font-sans text-xs text-gold-muted hover:text-gold hover:bg-gold/5"
                  >
                    <Link href="/book" className="flex items-center gap-1.5">
                      Book Program
                      <ArrowRight
                        size={12}
                        className="transition-transform duration-200 group-hover/btn:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </Button>
                </div>
              </motion.article>
            ),
          )}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.7, duration: 0.7 }}
          className="mt-12 text-center"
        >
          <Button
            asChild
            size="lg"
            className="bg-gold px-10 font-sans font-semibold text-background-alt hover:bg-gold-light shadow-[0_0_20px_rgba(212,175,55,0.25)]"
          >
            <Link href="/book">Book Session with Coach Dharun</Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
