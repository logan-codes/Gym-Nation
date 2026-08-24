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
    id: "weight-training",
    eyebrow: "Strength",
    name: "Weight Training",
    description:
      "Build real strength with expert-guided weight training. Progressive overload, proper form correction, and personalised plans for beginners to advanced lifters.",
    duration: "Ongoing",
    groupSize: "Group & 1-on-1",
    level: "All levels",
    highlight: true,
  },
  {
    id: "body-transformation",
    eyebrow: "Flagship Program",
    name: "90-Day Body Transformation",
    description:
      "Our signature Fat-to-Fit program. Custom diet plan + intensive training for 90 days. Over 300 success stories in Trichy. Starting at \u20B97,777.",
    duration: "90 Days",
    groupSize: "Small group",
    level: "All levels",
    highlight: false,
  },
  {
    id: "personal-training",
    eyebrow: "1-on-1",
    name: "Personal Training",
    description:
      "One-on-one expert coaching with personalised workouts, nutrition guidance, and real-time form correction from our certified personal trainers.",
    duration: "Per session",
    groupSize: "Strictly 1-on-1",
    level: "All levels",
    highlight: false,
  },
  {
    id: "cardio",
    eyebrow: "Cardio",
    name: "Cardio Training",
    description:
      "Dedicated cardio zone with modern equipment. Structured HIIT and steady-state programs to burn fat, improve endurance, and boost cardiovascular health.",
    duration: "Per session",
    groupSize: "Open floor",
    level: "All levels",
    highlight: false,
  },
  {
    id: "online",
    eyebrow: "Remote",
    name: "Online Coaching",
    description:
      "Train anywhere in the world with a custom plan. Includes workout programming, diet plan, weekly check-ins, and direct coach access via WhatsApp.",
    duration: "Ongoing",
    groupSize: "Remote 1-on-1",
    level: "All levels",
    highlight: false,
  },
  {
    id: "yoga",
    eyebrow: "Wellness",
    name: "Yoga & Zumba Classes",
    description:
      "Structured yoga and Zumba classes for flexibility, mental wellness, and active recovery. Expert-led sessions for all fitness backgrounds.",
    duration: "Per class",
    groupSize: "Group class",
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
          title="Find Your Program"
          subtitle="From monthly memberships to intensive transformation programs — GYM NATION has the right plan for every fitness goal."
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
            <Link href="/#contact">Enquire About Membership</Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
