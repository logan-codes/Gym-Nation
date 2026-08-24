"use client"

import { useRef, useState, useEffect } from "react"
import { motion, useInView, AnimatePresence } from "framer-motion"
import { Quote, ChevronLeft, ChevronRight } from "lucide-react"
import { SectionHeader } from "@/components/ui/section-header"

const testimonials = [
  {
    id: 1,
    quote:
      "Amazing gym experience! The trainers are friendly, professional, and always guide with proper techniques. The gym is clean, well-equipped, and super motivating.",
    name: "Tamil Selvan",
    result: "Consistent progress with expert guidance",
    program: "Strength Training",
    rating: 4,
  },
  {
    id: 2,
    quote:
      "One of the best gyms I&apos;ve been to! Clean space, well-maintained machines, and knowledgeable trainers who genuinely care about your progress.",
    name: "David",
    result: "Exceptional gym environment & equipment",
    program: "General Fitness",
    rating: 5,
  },
  {
    id: 3,
    quote:
      "The training is totally awesome! I was 98kg before joining and now I&apos;m 85kg. Feeling so happy! Thank you Gym Nation.",
    name: "Ameer Khan",
    result: "Lost 13kg — 98kg to 85kg",
    program: "Body Transformation",
    rating: 4,
  },
  {
    id: 4,
    quote:
      "Excellent trainers and great equipment. The 90-day transformation program is life-changing. I never imagined I could achieve these results in Trichy.",
    name: "Priya S.",
    result: "Completed 90-Day Fat-to-Fit program",
    program: "90-Day Transformation",
    rating: 5,
  },
  {
    id: 5,
    quote:
      "GYM NATION has two branches which makes it very convenient. The KK Nagar branch is top-notch. Staff are helpful and the atmosphere pushes you to do better every day.",
    name: "Karthik R.",
    result: "Regular member, KK Nagar branch",
    program: "Cardio & Conditioning",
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
