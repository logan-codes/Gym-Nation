"use client"

import { useRef, useState, useCallback } from "react"
import Image from "next/image"
import { motion, useInView, AnimatePresence } from "framer-motion"
import { X, ZoomIn, ChevronLeft, ChevronRight } from "lucide-react"
import { SectionHeader } from "@/components/ui/section-header"

// Real transformation photos downloaded from gymnationtrichy.com/story/
// story-3, story-4, story-11 returned 404 — they don't exist on the old server
const galleryItems = [
  { id: 1,  src: "/images/gallery/story-1.png",  label: "Transformation journey — GYM NATION member",       span: "col-span-2 row-span-2" },
  { id: 2,  src: "/images/gallery/story-2.png",  label: "Before & after — weight loss result",              span: "" },
  { id: 3,  src: "/images/gallery/story-5.png",  label: "Client success story — 90-Day program",            span: "" },
  { id: 4,  src: "/images/gallery/story-6.png",  label: "Member transformation — strength training",        span: "" },
  { id: 5,  src: "/images/gallery/story-7.png",  label: "Body recomposition — GYM NATION Trichy",          span: "" },
  { id: 6,  src: "/images/gallery/story-8.png",  label: "Fat-to-fit transformation journey",               span: "col-span-2" },
  { id: 7,  src: "/images/gallery/story-9.png",  label: "Client result — KK Nagar branch",                 span: "" },
  { id: 8,  src: "/images/gallery/story-10.png", label: "Member success — Puthur branch",                  span: "" },
  { id: 9,  src: "/images/gallery/story-12.png", label: "90-Day challenge — visible transformation",       span: "" },
  { id: 10, src: "/images/gallery/story-13.png", label: "Weight loss journey — GYM NATION",                span: "" },
  { id: 11, src: "/images/gallery/story-14.png", label: "Muscle gain transformation",                      span: "" },
  { id: 12, src: "/images/gallery/story-15.png", label: "Coach Dharun's client — body transformation",    span: "" },
  { id: 13, src: "/images/gallery/story-16.png", label: "Before & after — Puthur branch member",          span: "" },
  { id: 14, src: "/images/gallery/story-17.png", label: "Transformation result — 300+ community",         span: "" },
  { id: 15, src: "/images/gallery/story-18.png", label: "Client review — body transformation success",    span: "" },
  { id: 16, src: "/images/gallery/story-19.png", label: "Fitness journey — GYM NATION Trichy",            span: "" },
  { id: 17, src: "/images/gallery/story-20.png", label: "Member transformation — certified trainers",     span: "" },
  { id: 18, src: "/images/gallery/story-21.png", label: "90-Day transformation — before & after",         span: "" },
  { id: 19, src: "/images/gallery/story-22.png", label: "Success story — GYM NATION community",           span: "" },
]

// Show first 9 in the main grid (best visual coverage of the masonry layout)
const gridItems = galleryItems.slice(0, 9)

export function GallerySection() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-10%" })
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null)

  const prev = useCallback(() => {
    setLightboxIdx((i) => (i === null ? null : (i - 1 + galleryItems.length) % galleryItems.length))
  }, [])

  const next = useCallback(() => {
    setLightboxIdx((i) => (i === null ? null : (i + 1) % galleryItems.length))
  }, [])

  const activeItem = lightboxIdx !== null ? galleryItems[lightboxIdx] : null

  return (
    <section
      id="gallery"
      ref={ref}
      className="section-pad bg-background"
      aria-labelledby="gallery-heading"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeader
          eyebrow="Gallery"
          title="Inside GYM NATION"
          subtitle={`Real transformation photos from our KK Nagar and Puthur branches — ${galleryItems.length} documented results.`}
          id="gallery-heading"
        />

        {/* Masonry grid — 9 photos visible */}
        <div className="mt-12 grid auto-rows-[180px] grid-cols-2 gap-3 lg:grid-cols-4 lg:auto-rows-[220px]">
          {gridItems.map(({ id, src, label, span }, i) => (
            <motion.button
              key={id}
              type="button"
              onClick={() => setLightboxIdx(i)}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: i * 0.07, duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
              aria-label={`View photo: ${label}`}
              className={`group relative overflow-hidden rounded-sm border border-gold/10 bg-background-alt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${span}`}
            >
              {/* Real photo */}
              <Image
                src={src}
                alt={label}
                fill
                sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 350px"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Hover overlay */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-background-alt/0 opacity-0 transition-all duration-300 group-hover:bg-background-alt/70 group-hover:opacity-100">
                <ZoomIn size={20} className="text-gold" aria-hidden="true" />
                <p className="px-3 font-sans text-xs text-foreground/90 line-clamp-2 text-center">
                  {label}
                </p>
              </div>
            </motion.button>
          ))}
        </div>

        {/* "Show all" count */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.7 }}
          className="mt-5 text-center font-sans text-xs text-muted-foreground"
        >
          Showing 9 of {galleryItems.length} transformation photos.{" "}
          <button
            type="button"
            onClick={() => setLightboxIdx(9)}
            className="text-gold underline underline-offset-2 hover:text-gold-light transition-colors"
          >
            View all {galleryItems.length} →
          </button>
        </motion.p>
      </div>

      {/* ── Lightbox ─────────────────────────────────────── */}
      <AnimatePresence>
        {lightboxIdx !== null && activeItem && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Photo: ${activeItem.label}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-background-alt/92 backdrop-blur-md p-4 sm:p-8"
            onClick={() => setLightboxIdx(null)}
          >
            <motion.div
              key={lightboxIdx}
              initial={{ scale: 0.93, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.93, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl overflow-hidden rounded-sm border border-gold/20 shadow-2xl"
              style={{ aspectRatio: "4/5", maxHeight: "82vh" }}
            >
              {/* Real full-size photo */}
              <Image
                src={activeItem.src}
                alt={activeItem.label}
                fill
                sizes="(max-width: 768px) 95vw, 768px"
                className="object-contain bg-background-alt"
                priority
              />

              {/* Close */}
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close photo"
                className="absolute right-3 top-3 z-10 flex size-8 items-center justify-center rounded-full bg-background-alt/80 text-foreground backdrop-blur-sm transition-colors hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <X size={14} />
              </button>

              {/* Prev / Next */}
              <button
                type="button"
                onClick={prev}
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 z-10 flex size-9 items-center justify-center rounded-full bg-background-alt/80 text-foreground backdrop-blur-sm transition-colors hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 z-10 flex size-9 items-center justify-center rounded-full bg-background-alt/80 text-foreground backdrop-blur-sm transition-colors hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <ChevronRight size={16} />
              </button>

              {/* Caption strip */}
              <div className="absolute bottom-0 left-0 right-0 bg-background-alt/85 p-4 backdrop-blur-sm">
                <p className="font-sans text-sm text-foreground/90">{activeItem.label}</p>
                <p className="mt-0.5 font-display text-xs text-gold-muted">
                  {lightboxIdx + 1} / {galleryItems.length} · GYM NATION Trichy
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
