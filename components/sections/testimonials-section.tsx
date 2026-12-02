"use client"

import { useRef, useState, useEffect } from "react"
import Image from "next/image"
import { motion, useInView, AnimatePresence } from "framer-motion"
import { Quote, ChevronLeft, ChevronRight } from "lucide-react"
import { SectionHeader } from "@/components/ui/section-header"

const testimonials = [
  {
    id: 1,
    quote:
      "Amazing gym experience! The trainers are friendly, professional, and always guide with proper techniques. The gym is clean, well-equipped, and super motivating. Big thanks to Coach Dharun bro and the entire team for the support ❤️‍🩹✨",
    name: "Tamil Selvan",
    role: "Member since 2023",
    result: "Transformed with proper technique & motivation",
    program: "Strength Training",
    rating: 5,
    avatar: "/images/testimonials/tamilselvan.png",
  },
  {
    id: 2,
    quote:
      "One of the best gyms I&apos;ve been to! Clean space, well-maintained machines, and knowledgeable trainers who genuinely care about your progress. Thanks a lot to Coach DHARUN 😎 and trainers William &amp; Yogi brothers for treating us like family, not just clients ❤️‍🩹",
    name: "David",
    role: "Gym Member",
    result: "Treated like family, expert progress tracking",
    program: "General Fitness",
    rating: 5,
    avatar: "/images/testimonials/david.png",
  },
  {
    id: 3,
    quote:
      "I joined Gym Nation Trichy last week. Training is really good and the ambience is superb. All the equipment is modern. My trainer Leo gives excellent training and shares lots of tips to improve my physique. Very satisfied with the experience!",
    name: "Kulasekaran Kannan",
    role: "Gym Member",
    result: "Excellent training & modern equipment",
    program: "Weight Training",
    rating: 5,
    avatar: "/images/testimonials/kulasekarankannan.png",
  },
  {
    id: 4,
    quote:
      "I&apos;m truly impressed! The facilities are top-notch and well-maintained. The gym is clean, well-organized, and easy to navigate with plenty of space for cardio, weights, and stretching. No waiting for machines at all! Highly recommend this place.",
    name: "Samu Vel",
    role: "Gym Member",
    result: "Clean space & no waiting for machines",
    program: "Cardio & Conditioning",
    rating: 5,
    avatar: "/images/testimonials/SamuVel.png",
  },
  {
    id: 5,
    quote:
      "I was worried about my weight and joined Gym Nation on my friend&apos;s suggestion. The training is totally awesome! My trainer Jero William&apos;s training style is amazing. I was 98kg before joining and now I&apos;m 85kg. Feeling so happy! Thank you Gym Nation ♥️",
    name: "Ameer Khan",
    role: "Gym Member",
    result: "Lost 13kg — 98kg to 85kg",
    program: "Body Transformation",
    rating: 5,
    avatar: "/images/testimonials/AmeerKhan.png",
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
          eyebrow="What Readers &amp; Clients Say"
          title="Real Proof from Real People"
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
                  <footer className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div className="flex items-center gap-4">
                      {t.avatar && (
                        <div className="relative size-14 shrink-0 overflow-hidden rounded-full border-2 border-gold/40">
                          <Image
                            src={t.avatar}
                            alt={t.name}
                            fill
                            sizes="56px"
                            className="object-cover"
                          />
                        </div>
                      )}
                      <div>
                        <p className="font-sans text-base font-semibold text-foreground">
                          {t.name}
                        </p>
                        <p className="eyebrow mt-0.5 text-gold">
                          {t.role} · {t.program}
                        </p>
                        <StarRating count={t.rating} />
                      </div>
                    </div>
                    <div className="rounded-full border border-gold/20 bg-gold/5 px-4 py-2 text-center">
                      <p className="font-sans text-xs font-semibold text-gold">{t.result}</p>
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
          {testimonials.map(({ id, name, result, rating, avatar }, i) => (
            <motion.button
              key={id}
              type="button"
              onClick={() => setCurrent(i)}
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.07, duration: 0.6 }}
              aria-label={`View testimonial from ${name}`}
              aria-current={i === current ? "true" : undefined}
              className={`flex items-start gap-3 rounded-sm border p-4 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                i === current
                  ? "border-gold/40 bg-card gold-glow"
                  : "border-gold/10 bg-card/50 hover:border-gold/25"
              }`}
            >
              {avatar && (
                <div className="relative size-10 shrink-0 overflow-hidden rounded-full border border-gold/30">
                  <Image
                    src={avatar}
                    alt={name}
                    fill
                    sizes="40px"
                    className="object-cover"
                  />
                </div>
              )}
              <div className="min-w-0">
                <p className="font-sans text-xs font-medium text-foreground truncate">
                  {name}
                </p>
                <p className="eyebrow mt-0.5 text-gold-muted/80 line-clamp-1">
                  {result}
                </p>
                <StarRating count={rating} />
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  )
}
