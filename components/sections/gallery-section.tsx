"use client"

import { useRef, useState } from "react"
import { motion, useInView, AnimatePresence } from "framer-motion"
import { X, ZoomIn } from "lucide-react"
import { SectionHeader } from "@/components/ui/section-header"

// TODO: Replace placeholder colors with real image imports — see docs/CONTENT.md
const galleryItems = [
  { id: 1, label: "Gym floor — deadlift platform", bg: "#12150E", accent: "#B8860B", span: "col-span-2 row-span-2" },
  { id: 2, label: "Pre-competition posing", bg: "#0B0D08", accent: "#D4AF37", span: "" },
  { id: 3, label: "Group session energy", bg: "#181B13", accent: "#C9A227", span: "" },
  { id: 4, label: "Behind the camera setup", bg: "#0B0D08", accent: "#F4C430", span: "" },
  { id: 5, label: "Client transformation — Priya K.", bg: "#181B13", accent: "#B8860B", span: "" },
  { id: 6, label: "Early morning training", bg: "#12150E", accent: "#D4AF37", span: "col-span-2" },
]

export function GallerySection() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-10%" })
  const [lightboxId, setLightboxId] = useState<number | null>(null)

  const activeLightbox = galleryItems.find((g) => g.id === lightboxId)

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
          title="Inside Gym Nation"
          subtitle="Real moments from the gym floor, behind the camera, and on the competition stage."
          id="gallery-heading"
        />

        <div className="mt-12 grid auto-rows-[180px] grid-cols-2 gap-3 lg:grid-cols-4 lg:auto-rows-[220px]">
          {galleryItems.map(({ id, label, bg, accent, span }, i) => (
            <motion.button
              key={id}
              type="button"
              onClick={() => setLightboxId(id)}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: i * 0.08, duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
              aria-label={`View photo: ${label}`}
              className={`group relative overflow-hidden rounded-sm border border-gold/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${span}`}
            >
              {/* Placeholder — replace with <Image> component */}
              <div
                className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
                style={{
                  background: `linear-gradient(160deg, ${bg} 0%, ${accent}30 100%)`,
                }}
              >
                {/* Faux film grain on placeholder */}
                <div className="absolute inset-0 opacity-20 mix-blend-overlay"
                  style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")" }}
                />
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-background-alt/0 opacity-0 transition-all duration-300 group-hover:bg-background-alt/75 group-hover:opacity-100">
                <ZoomIn size={20} className="text-gold" aria-hidden="true" />
                <p className="px-3 font-sans text-xs text-foreground/80 line-clamp-2 text-center">
                  {label}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxId !== null && activeLightbox && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Photo: ${activeLightbox.label}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-background-alt/90 backdrop-blur-md p-6"
            onClick={() => setLightboxId(null)}
          >
            <motion.div
              initial={{ scale: 0.92 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.92 }}
              transition={{ type: "spring", stiffness: 280, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[80vh] w-full max-w-3xl overflow-hidden rounded-sm border border-gold/20"
              style={{
                background: `linear-gradient(160deg, ${activeLightbox.bg} 0%, ${activeLightbox.accent}40 100%)`,
                aspectRatio: "16/9",
              }}
            >
              <button
                type="button"
                onClick={() => setLightboxId(null)}
                aria-label="Close photo"
                className="absolute right-4 top-4 z-10 flex size-8 items-center justify-center rounded-full bg-background-alt/80 text-foreground backdrop-blur-sm transition-colors hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <X size={14} />
              </button>
              <div className="absolute bottom-0 left-0 right-0 bg-background-alt/80 p-4 backdrop-blur-sm">
                <p className="font-sans text-sm text-foreground/90">
                  {activeLightbox.label}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
