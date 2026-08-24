"use client"

import { useRef, useState, useCallback, useEffect } from "react"
import Image from "next/image"
import { motion, useInView, AnimatePresence } from "framer-motion"
import { X, ZoomIn, ChevronLeft, ChevronRight, Sparkles, Trophy, LayoutGrid, Rows } from "lucide-react"
import { SectionHeader } from "@/components/ui/section-header"
import { Button } from "@/components/ui/button"

// 45 real transformation photos from gymnationtrichy.com/story/
const jpgList = new Set([3, 4, 11, 23, 28, 45])

const galleryItems = Array.from({ length: 45 }, (_, i) => {
  const num = i + 1
  const ext = jpgList.has(num) ? "jpg" : "png"
  return {
    id: num,
    src: `/images/gallery/story-${num}.${ext}`,
    label: `Client Transformation #${num} — GYM NATION Trichy`,
  }
})

// Split 45 items into two balanced rows for dual-direction infinite marquee
const row1 = galleryItems.slice(0, 23)
const row2 = galleryItems.slice(23)

export function GallerySection() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-10%" })

  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null)
  const [viewMode, setViewMode] = useState<"stream" | "grid">("stream")

  const prev = useCallback(() => {
    setLightboxIdx((i) => (i === null ? null : (i - 1 + galleryItems.length) % galleryItems.length))
  }, [])

  const next = useCallback(() => {
    setLightboxIdx((i) => (i === null ? null : (i + 1) % galleryItems.length))
  }, [])

  // Keyboard navigation
  useEffect(() => {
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
      id="gallery"
      ref={ref}
      className="section-pad bg-background relative overflow-hidden"
      aria-labelledby="gallery-heading"
    >
      {/* Background ambience */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-gold/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-power-red/5 blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 lg:px-10 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <SectionHeader
            eyebrow="Transformation Gallery"
            title="Inside GYM NATION"
            subtitle="45 documented client transformations from our KK Nagar &amp; Puthur branches. Hover to pause, click any photo to inspect."
            id="gallery-heading"
          />

          {/* Controls / View Toggle */}
          <div className="flex items-center gap-3 self-start md:self-auto pb-2">
            <div className="flex items-center rounded-lg border border-gold/20 bg-card p-1">
              <button
                type="button"
                onClick={() => setViewMode("stream")}
                className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-display font-bold uppercase transition-colors ${
                  viewMode === "stream"
                    ? "bg-gold text-background-alt shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Rows size={14} />
                Infinite Stream
              </button>
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-display font-bold uppercase transition-colors ${
                  viewMode === "grid"
                    ? "bg-gold text-background-alt shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <LayoutGrid size={14} />
                Grid View
              </button>
            </div>
          </div>
        </div>

        {/* ════════════════════════════════════════════════════════════════
            MODE 1: DUAL-ROW INFINITE SIDE-SCROLLING MARQUEE STREAM
        ════════════════════════════════════════════════════════════════ */}
        {viewMode === "stream" && (
          <div className="mt-12 space-y-5 pause-on-hover relative">
            
            {/* Left & Right gradient fade masks */}
            <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-20 z-20 bg-gradient-to-r from-background via-background/80 to-transparent" />
            <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-20 z-20 bg-gradient-to-l from-background via-background/80 to-transparent" />

            {/* Row 1 — Moving Left */}
            <div className="overflow-hidden py-1">
              <div className="animate-marquee flex gap-4">
                {[...row1, ...row1].map((item, idx) => (
                  <button
                    key={`row1-${item.id}-${idx}`}
                    type="button"
                    onClick={() => setLightboxIdx(item.id - 1)}
                    className="group relative w-[220px] sm:w-[260px] shrink-0 aspect-[4/5] overflow-hidden rounded-xl border border-gold/20 bg-card shadow-md transition-all duration-300 hover:scale-105 hover:border-gold hover:shadow-[0_0_25px_rgba(232,184,75,0.35)]"
                  >
                    <Image
                      src={item.src}
                      alt={item.label}
                      fill
                      sizes="260px"
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background-alt/90 via-transparent to-transparent opacity-50 group-hover:opacity-80 transition-opacity" />
                    
                    {/* Hover Zoom Badge */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="flex size-11 items-center justify-center rounded-full bg-gold text-background-alt shadow-lg scale-90 group-hover:scale-100 transition-transform">
                        <ZoomIn size={18} />
                      </div>
                    </div>

                    <div className="absolute bottom-0 left-0 right-0 p-3 bg-background-alt/70 backdrop-blur-xs border-t border-white/10 text-left">
                      <p className="font-display text-xs font-bold uppercase text-gold leading-tight">
                        Transformation #{item.id}
                      </p>
                      <p className="font-sans text-[10px] text-muted-foreground">GYM NATION Trichy</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Row 2 — Moving Right (Reverse) */}
            <div className="overflow-hidden py-1">
              <div className="animate-marquee-reverse flex gap-4">
                {[...row2, ...row2].map((item, idx) => (
                  <button
                    key={`row2-${item.id}-${idx}`}
                    type="button"
                    onClick={() => setLightboxIdx(item.id - 1)}
                    className="group relative w-[220px] sm:w-[260px] shrink-0 aspect-[4/5] overflow-hidden rounded-xl border border-gold/20 bg-card shadow-md transition-all duration-300 hover:scale-105 hover:border-gold hover:shadow-[0_0_25px_rgba(232,184,75,0.35)]"
                  >
                    <Image
                      src={item.src}
                      alt={item.label}
                      fill
                      sizes="260px"
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background-alt/90 via-transparent to-transparent opacity-50 group-hover:opacity-80 transition-opacity" />
                    
                    {/* Hover Zoom Badge */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="flex size-11 items-center justify-center rounded-full bg-gold text-background-alt shadow-lg scale-90 group-hover:scale-100 transition-transform">
                        <ZoomIn size={18} />
                      </div>
                    </div>

                    <div className="absolute bottom-0 left-0 right-0 p-3 bg-background-alt/70 backdrop-blur-xs border-t border-white/10 text-left">
                      <p className="font-display text-xs font-bold uppercase text-gold leading-tight">
                        Transformation #{item.id}
                      </p>
                      <p className="font-sans text-[10px] text-muted-foreground">GYM NATION Trichy</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Instruction strip */}
            <div className="pt-2 flex items-center justify-center gap-2 text-xs text-muted-foreground">
              <Sparkles size={13} className="text-gold" />
              <span>Hover anywhere over the rows to pause stream · Click any image to view in full resolution</span>
            </div>
          </div>
        )}

        {/* ════════════════════════════════════════════════════════════════
            MODE 2: COMPLETE MASONRY GRID VIEW (ALL 45 PHOTOS)
        ════════════════════════════════════════════════════════════════ */}
        {viewMode === "grid" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5"
          >
            {galleryItems.map((item) => (
              <button
                key={`grid-${item.id}`}
                type="button"
                onClick={() => setLightboxIdx(item.id - 1)}
                className="group relative aspect-[4/5] overflow-hidden rounded-xl border border-gold/15 bg-card shadow-sm transition-all duration-300 hover:scale-105 hover:border-gold hover:shadow-lg"
              >
                <Image
                  src={item.src}
                  alt={item.label}
                  fill
                  sizes="(max-width: 768px) 50vw, 20vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background-alt/90 via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity" />
                <div className="absolute bottom-0 left-0 right-0 p-2.5 bg-background-alt/80 backdrop-blur-xs text-left">
                  <p className="font-display text-[11px] font-bold uppercase text-gold">
                    #{item.id}
                  </p>
                </div>
              </button>
            ))}
          </motion.div>
        )}

      </div>

      {/* ── Interactive Lightbox Modal ────────────────────────────── */}
      <AnimatePresence>
        {lightboxIdx !== null && activeItem && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Photo: ${activeItem.label}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 backdrop-blur-xl p-4 sm:p-6"
            onClick={() => setLightboxIdx(null)}
          >
            <motion.div
              key={lightboxIdx}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-hidden rounded-2xl border border-gold/30 bg-card shadow-2xl flex flex-col"
            >
              {/* Image Stage */}
              <div className="relative aspect-[4/5] sm:aspect-[16/11] w-full bg-black overflow-hidden flex items-center justify-center">
                <Image
                  src={activeItem.src}
                  alt={activeItem.label}
                  fill
                  sizes="(max-width: 1024px) 95vw, 1024px"
                  className="object-contain"
                  priority
                />

                {/* Close Button */}
                <button
                  type="button"
                  onClick={() => setLightboxIdx(null)}
                  aria-label="Close photo"
                  className="absolute right-4 top-4 z-20 flex size-9 items-center justify-center rounded-full bg-background-alt/80 text-foreground backdrop-blur-md transition-colors hover:text-gold hover:bg-black border border-white/10"
                >
                  <X size={16} />
                </button>

                {/* Navigation Arrows */}
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous transformation"
                  className="absolute left-4 top-1/2 -translate-y-1/2 z-20 flex size-11 items-center justify-center rounded-full bg-background-alt/85 text-foreground backdrop-blur-md transition-colors hover:bg-gold hover:text-background-alt border border-gold/30 shadow-lg"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next transformation"
                  className="absolute right-4 top-1/2 -translate-y-1/2 z-20 flex size-11 items-center justify-center rounded-full bg-background-alt/85 text-foreground backdrop-blur-md transition-colors hover:bg-gold hover:text-background-alt border border-gold/30 shadow-lg"
                >
                  <ChevronRight size={20} />
                </button>
              </div>

              {/* Bottom Info Bar */}
              <div className="border-t border-gold/20 bg-background-alt/95 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <span className="font-display text-xs font-bold uppercase text-gold">
                    Transformation {lightboxIdx + 1} of {galleryItems.length}
                  </span>
                  <h4 className="font-sans text-sm font-semibold text-foreground mt-0.5">
                    {activeItem.label}
                  </h4>
                </div>
                <div className="flex items-center gap-3">
                  <Button
                    asChild
                    size="sm"
                    className="bg-gold font-display font-bold uppercase text-xs text-background-alt hover:bg-gold-light"
                  >
                    <a href="/#contact">Start Transformation</a>
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
