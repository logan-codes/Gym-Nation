"use client"

import * as React from "react"
import Image from "next/image"
import { motion, useInView, AnimatePresence } from "framer-motion"
import { Trophy, TrendingDown, ArrowRight, X, ChevronLeft, ChevronRight, Sparkles, CheckCircle2, Eye } from "lucide-react"
import { SectionHeader } from "@/components/ui/section-header"
import { Button } from "@/components/ui/button"

export interface CaseStudy {
  id: string
  clientName: string
  achievement: string
  duration: string
  startingWeight: string
  endingWeight: string
  waistLoss: string
  keyChanges: string[]
  image: string
  category: "Fat Loss" | "Muscle Gain" | "Health Reversal" | "Women's Fitness"
  quote: string
}

const featuredCaseStudies: CaseStudy[] = [
  {
    id: "ameer-khan",
    clientName: "Ameer Khan",
    achievement: "Lost 13kg & Built Athletic Physique",
    duration: "90 Days",
    startingWeight: "98 kg",
    endingWeight: "85 kg",
    waistLoss: "-5 inches",
    category: "Fat Loss",
    image: "/images/testimonials/AmeerKhan.png",
    keyChanges: [
      "2,200 kcal high-protein deficit (160g daily protein)",
      "4-day upper/lower progressive resistance split",
      "Traditional South Indian carbs budgeted, not cut",
    ],
    quote:
      "I was worried about my weight. With Coach Dharun's precise macros, I dropped 13kg without feeling starved.",
  },
  {
    id: "sri-devi",
    clientName: "Mrs. Sri Devi",
    achievement: "Grade-2 Fatty Liver Reversal & Knee Recovery",
    duration: "6 Months",
    startingWeight: "82 kg",
    endingWeight: "71 kg",
    waistLoss: "-4 inches",
    category: "Health Reversal",
    image: "/images/reels/cover-2.png",
    keyChanges: [
      "Anti-inflammatory whole food nutrition protocol",
      "Low-impact machine resistance for joint rebuilding",
      "Visceral fat reduction cleared medical liver tests",
    ],
    quote:
      "My doctor was shocked when my blood reports came back clean. The knee pain is gone completely.",
  },
  {
    id: "naresh-bodybuilding",
    clientName: "Naresh",
    achievement: "Surya Classic Men's Physique Top Finish",
    duration: "16 Weeks",
    startingWeight: "78 kg",
    endingWeight: "68 kg (Stage Ready)",
    waistLoss: "-6 inches",
    category: "Muscle Gain",
    image: "/images/reels/cover-4.png",
    keyChanges: [
      "Carb cycling and sodium-potassium peaking protocol",
      "Biomechanical focus on upper chest and rear deltoid density",
      "Zero metabolic crash during single-digit body fat prep",
    ],
    quote:
      "Coach Dharun brings science to contest prep. No bro-science water cuts, just dialed conditioning.",
  },
]

// 45 real transformation photos from gallery
const jpgList = new Set([3, 4, 11, 23, 28, 45])
const galleryItems = Array.from({ length: 45 }, (_, i) => {
  const num = i + 1
  const ext = jpgList.has(num) ? "jpg" : "png"
  return {
    id: num,
    src: `/images/gallery/story-${num}.${ext}`,
    label: `Transformation #${num} · Coach Dharun`,
  }
})

const row1 = galleryItems.slice(0, 23)
const row2 = galleryItems.slice(23)

export function CaseStudiesSection() {
  const ref = React.useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-10%" })
  const [lightboxIdx, setLightboxIdx] = React.useState<number | null>(null)

  const prev = React.useCallback(() => {
    setLightboxIdx((i) => (i === null ? null : (i - 1 + galleryItems.length) % galleryItems.length))
  }, [])

  const next = React.useCallback(() => {
    setLightboxIdx((i) => (i === null ? null : (i + 1) % galleryItems.length))
  }, [])

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIdx === null) return
      if (e.key === "ArrowLeft") prev()
      if (e.key === "ArrowRight") next()
      if (e.key === "Escape") setLightboxIdx(null)
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [lightboxIdx, next, prev])

  const activeItem = lightboxIdx !== null ? galleryItems[lightboxIdx] : null

  return (
    <section
      id="results"
      ref={ref}
      className="section-pad bg-background-alt relative overflow-hidden"
      aria-labelledby="casestudies-heading"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <SectionHeader
            eyebrow="300+ Documented Transformations"
            title="Real People. Real Data."
            subtitle="Explore detailed metric breakdowns and photo evidence of clients coached by Dharun across Tamil Nadu."
            id="casestudies-heading"
          />

          <div className="rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-xs font-bold text-gold backdrop-blur-md self-start md:self-auto">
            100% Unfiltered Proof
          </div>
        </div>

        {/* ── Featured Deep-Dive Case Studies Grid ──────────────────── */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredCaseStudies.map((study, idx) => (
            <motion.div
              key={study.id}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group flex flex-col justify-between rounded-2xl border border-gold/20 bg-card p-6 shadow-xl transition-all duration-300 hover:border-gold hover:-translate-y-1.5"
            >
              <div>
                {/* Top Badge & Duration */}
                <div className="flex items-center justify-between border-b border-gold/15 pb-4">
                  <span className="rounded-full bg-gold/15 px-3 py-1 font-display text-[11px] font-bold uppercase tracking-wider text-gold">
                    {study.category}
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">
                    Timeline: {study.duration}
                  </span>
                </div>

                {/* Client Name & Heading */}
                <h3 className="font-display text-2xl font-black uppercase text-foreground mt-4 group-hover:text-gold transition-colors leading-tight">
                  {study.clientName}
                </h3>
                <p className="font-sans text-xs text-gold-light font-medium mt-1">
                  {study.achievement}
                </p>

                {/* Metrics Box */}
                <div className="mt-5 grid grid-cols-3 gap-2 rounded-xl border border-gold/15 bg-background-alt p-3 text-center">
                  <div>
                    <span className="text-[10px] text-muted-foreground uppercase font-bold">Start</span>
                    <p className="font-display text-sm font-bold text-foreground mt-0.5">{study.startingWeight}</p>
                  </div>
                  <div className="border-x border-gold/10">
                    <span className="text-[10px] text-muted-foreground uppercase font-bold">Result</span>
                    <p className="font-display text-sm font-black text-gold mt-0.5">{study.endingWeight}</p>
                  </div>
                  <div>
                    <span className="text-[10px] text-muted-foreground uppercase font-bold">Waist</span>
                    <p className="font-display text-sm font-bold text-emerald-400 mt-0.5">{study.waistLoss}</p>
                  </div>
                </div>

                {/* Protocol Highlights */}
                <div className="mt-5 space-y-2">
                  <p className="eyebrow text-[10px] text-muted-foreground">Protocol Highlights</p>
                  {study.keyChanges.map((change, cIdx) => (
                    <div key={cIdx} className="flex items-start gap-2 text-xs text-foreground/85">
                      <CheckCircle2 size={13} className="text-gold shrink-0 mt-0.5" />
                      <span>{change}</span>
                    </div>
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="mt-5 border-l-2 border-gold/40 pl-3 italic text-xs text-muted-foreground">
                  &ldquo;{study.quote}&rdquo;
                </blockquote>
              </div>

              {/* Bottom Card Action */}
              <div className="mt-6 pt-4 border-t border-gold/10 flex items-center justify-between">
                <span className="text-[11px] font-semibold text-gold">Verified Client Result</span>
                <a
                  href="#articles"
                  className="inline-flex items-center gap-1 text-xs font-bold uppercase text-foreground hover:text-gold transition-colors"
                >
                  <span>Read Breakdown</span>
                  <ArrowRight size={13} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── Infinite Dual-Row Proof Stream ───────────────────────── */}
        <div className="mt-20">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="eyebrow text-gold">45 Photo Case Study Archive</p>
              <h3 className="font-display text-2xl font-bold uppercase text-foreground">
                Documented Visual Proof
              </h3>
            </div>
            <span className="text-xs text-muted-foreground hidden sm:inline-block">
              Click any image to inspect details
            </span>
          </div>

          <div className="relative overflow-hidden pause-on-hover py-3 space-y-4">
            {/* Fade masks */}
            <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 z-20 bg-gradient-to-r from-background-alt via-background-alt/80 to-transparent" />
            <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 z-20 bg-gradient-to-l from-background-alt via-background-alt/80 to-transparent" />

            {/* Row 1 Stream */}
            <div className="animate-marquee flex gap-3">
              {[...row1, ...row1].map((item, i) => (
                <div
                  key={`r1-${item.id}-${i}`}
                  onClick={() => setLightboxIdx(item.id - 1)}
                  className="group relative h-40 sm:h-48 w-32 sm:w-36 shrink-0 cursor-pointer overflow-hidden rounded-xl border border-gold/20 bg-card transition-all duration-300 hover:scale-105 hover:border-gold hover:shadow-[0_0_20px_rgba(232,184,75,0.3)]"
                >
                  <Image
                    src={item.src}
                    alt={item.label}
                    fill
                    sizes="160px"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity" />
                  <div className="absolute bottom-2 left-2 right-2 text-[10px] font-bold text-white uppercase truncate">
                    Case #{item.id}
                  </div>
                </div>
              ))}
            </div>

            {/* Row 2 Stream (Reverse) */}
            <div className="animate-marquee-reverse flex gap-3">
              {[...row2, ...row2].map((item, i) => (
                <div
                  key={`r2-${item.id}-${i}`}
                  onClick={() => setLightboxIdx(item.id - 1)}
                  className="group relative h-40 sm:h-48 w-32 sm:w-36 shrink-0 cursor-pointer overflow-hidden rounded-xl border border-gold/20 bg-card transition-all duration-300 hover:scale-105 hover:border-gold hover:shadow-[0_0_20px_rgba(232,184,75,0.3)]"
                >
                  <Image
                    src={item.src}
                    alt={item.label}
                    fill
                    sizes="160px"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity" />
                  <div className="absolute bottom-2 left-2 right-2 text-[10px] font-bold text-white uppercase truncate">
                    Case #{item.id}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* ── Photo Lightbox ────────────────────────────────────────── */}
      <AnimatePresence>
        {lightboxIdx !== null && activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl"
            onClick={() => setLightboxIdx(null)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-xl w-full overflow-hidden rounded-2xl border-2 border-gold/40 bg-card shadow-2xl"
            >
              {/* Photo Area */}
              <div className="relative aspect-[3/4] w-full bg-black">
                <Image
                  src={activeItem.src}
                  alt={activeItem.label}
                  fill
                  className="object-contain"
                  priority
                />
                
                {/* Close Button */}
                <button
                  type="button"
                  onClick={() => setLightboxIdx(null)}
                  className="absolute top-4 right-4 z-20 flex size-9 items-center justify-center rounded-full bg-background-alt/90 border border-gold/30 text-foreground hover:bg-gold hover:text-background-alt transition-colors"
                >
                  <X size={16} />
                </button>

                {/* Left/Right Arrows */}
                <button
                  type="button"
                  onClick={prev}
                  className="absolute left-3 top-1/2 -translate-y-1/2 z-20 flex size-10 items-center justify-center rounded-full bg-background-alt/90 border border-gold/30 text-foreground hover:bg-gold hover:text-background-alt transition-colors"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={next}
                  className="absolute right-3 top-1/2 -translate-y-1/2 z-20 flex size-10 items-center justify-center rounded-full bg-background-alt/90 border border-gold/30 text-foreground hover:bg-gold hover:text-background-alt transition-colors"
                >
                  <ChevronRight size={18} />
                </button>
              </div>

              {/* Bottom Info */}
              <div className="p-5 bg-background-alt/95 flex items-center justify-between border-t border-gold/20">
                <div>
                  <span className="text-xs font-bold uppercase text-gold">Case Study {lightboxIdx + 1} of {galleryItems.length}</span>
                  <p className="font-sans text-sm font-medium text-foreground mt-0.5">{activeItem.label}</p>
                </div>
                <Button
                  asChild
                  size="sm"
                  className="bg-gold font-display text-xs font-bold uppercase text-background-alt hover:bg-gold-light"
                >
                  <a href="#articles" onClick={() => setLightboxIdx(null)}>
                    Read Method
                  </a>
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
