"use client"

import { useRef, useState, useEffect } from "react"
import { motion, useInView, AnimatePresence } from "framer-motion"
import { Quote, ChevronLeft, ChevronRight } from "lucide-react"
import { SectionHeader } from "@/components/ui/section-header"

const testimonials = [
  {
    id: 1,
    quote:
      "Coach Dharun&apos;s programming is on another level. I&apos;ve trained with coaches across Chennai and Trichy — nobody comes close to the detail and accountability here. Lost 14kg in 4 months.",
    name: "Priya K.",
    result: "Lost 14kg in 16 weeks",
    program: "Body Recomposition",
    rating: 5,
  },
  {
    id: 2,
    quote:
      "Training at Gym Nation Puthur changed everything. The equipment is world-class, the environment is elite. Coach Dharun genuinely invests in every member&apos;s transformation.",
    name: "Mohammed A.",
    result: "First powerlifting competition in 5 months",
    program: "Online Coaching",
    rating: 5,
  },
  {
    id: 3,
    quote:
      "I watched Coach Dharun&apos;s YouTube channel for months before joining. The content is genuinely educational. Same intensity and detail in person — no shortcuts, pure results.",
    name: "Rohan S.",
    result: "Added 40kg to his total in 5 months",
    program: "Strength & Conditioning",
    rating: 5,
  },
  {
    id: 4,
    quote:
      "As a woman, finding a coach in Trichy who uses real science — not crash diets — was a game-changer. Coach Dharun delivers sustainable, evidence-based results every time.",
    name: "Kavya R.",
    result: "12% body fat reduction, maintained strength",
    program: "Nutrition Consulting",
    rating: 5,
  },
  {
    id: 5,
    quote:
      "The competition prep guidance from Coach Dharun was the best I&apos;ve had in Tamil Nadu. Peak week execution was flawless. First place at state championship.",
    name: "Arjun M.",
    result: "1st place, Classic Physique, State Championship",
    program: "Competition Prep",
    rating: 5,
  },
]

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className={i < count ? "text-gold" : "text-muted-foreground/30"}
          aria-hidden="true"
        >
          ★
        </span>
      ))}
    </div>
  )
}

export function TestimonialsSection() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-12%" })
  const [current, setCurrent] = useState(0)

  const prev = () =>
    setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length)
  const next = () => setCurrent((c) => (c + 1) % testimonials.length)

  // Auto-advance
  useEffect(() => {
    const id = setInterval(next, 6000)
    return () => clearInterval(id)
  }, [])

  const t = testimonials[current]

  return (
    <section
      id="testimonials"
      ref={ref}
      className="section-pad bg-background-alt"
      aria-labelledby="testimonials-heading"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeader
          eyebrow="Transformations"
          title="The Results Speak"
          align="center"
          id="testimonials-heading"
        />

        {/* Featured carousel */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1], delay: 0.15 }}
          className="mx-auto mt-14 max-w-3xl"
        >
          <div
            className="relative overflow-hidden rounded-sm border border-gold/15 bg-card p-8 lg:p-12"
            role="region"
            aria-label="Testimonial carousel"
            aria-live="polite"
          >
            {/* Top gold line */}
            <div className="absolute top-0 left-8 right-8 h-px bg-gold-gradient" />

            <AnimatePresence mode="wait">
              <motion.div
                key={t.id}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.45, ease: "easeInOut" }}
              >
                <Quote
                  size={32}
                  className="mb-6 text-gold/30"
                  aria-hidden="true"
                />
                <blockquote>
                  <p
                    className="font-display text-2xl font-light italic leading-snug text-foreground/90 lg:text-3xl"
                    dangerouslySetInnerHTML={{ __html: `&ldquo;${t.quote}&rdquo;` }}
                  />
                  <footer className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                      <p className="font-sans text-sm font-medium text-foreground">
                        {t.name}
                      </p>
                      <p className="eyebrow mt-0.5 text-gold-muted">
                        {t.program}
                      </p>
                      <StarRating count={t.rating} />
                    </div>
                    <div className="rounded-full border border-gold/20 px-4 py-2 text-center">
                      <p className="font-sans text-xs text-gold">{t.result}</p>
                    </div>
                  </footer>
                </blockquote>
              </motion.div>
            </AnimatePresence>

            {/* Controls */}
            <div className="mt-8 flex items-center justify-between">
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setCurrent(i)}
                    aria-label={`Go to testimonial ${i + 1}`}
                    aria-current={i === current ? "true" : undefined}
                    className={`h-1 rounded-full transition-all duration-300 ${
                      i === current
                        ? "w-6 bg-gold"
                        : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/60"
                    }`}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous testimonial"
                  className="flex size-8 items-center justify-center rounded-full border border-gold/20 text-muted-foreground transition-colors hover:border-gold/40 hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <ChevronLeft size={14} />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next testimonial"
                  className="flex size-8 items-center justify-center rounded-full border border-gold/20 text-muted-foreground transition-colors hover:border-gold/40 hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* All testimonials mini-grid */}
        <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-5">
          {testimonials.map(({ id, name, result, rating }, i) => (
            <motion.button
              key={id}
              type="button"
              onClick={() => setCurrent(i)}
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.07, duration: 0.6 }}
              aria-label={`View testimonial from ${name}`}
              aria-current={i === current ? "true" : undefined}
              className={`rounded-sm border p-4 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                i === current
                  ? "border-gold/40 bg-card gold-glow"
                  : "border-gold/10 bg-card/50 hover:border-gold/25"
              }`}
            >
              <p className="font-sans text-xs font-medium text-foreground">
                {name}
              </p>
              <p className="eyebrow mt-1 text-gold-muted/80 line-clamp-1">
                {result}
              </p>
              <StarRating count={rating} />
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  )
}
