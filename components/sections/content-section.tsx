"use client"

import { useRef } from "react"
import { motion, useInView, type Variants } from "framer-motion"
import { ExternalLink } from "lucide-react"
import { YoutubeIcon, InstagramIcon } from "@/components/ui/social-icons"
import { SectionHeader } from "@/components/ui/section-header"

// TODO: Replace video IDs and Instagram post URLs with real content (see docs/CONTENT.md)
const youtubeVideos = [
  {
    id: "dQw4w9WgXcQ",
    title: "Full Day of Eating — 4000 Calories for Mass",
    views: "284K views",
    duration: "18:32",
  },
  {
    id: "dQw4w9WgXcQ",
    title: "My Complete Push Day Programme",
    views: "192K views",
    duration: "24:05",
  },
  {
    id: "dQw4w9WgXcQ",
    title: "6-Month Body Transformation: Client Story",
    views: "510K views",
    duration: "12:14",
  },
]

const instagramPosts = [
  {
    id: "post1",
    caption: "PR day at the gym. 200kg deadlift. The grind never lies.",
    likes: "14.2K",
    imgPlaceholder: "#B8860B",
  },
  {
    id: "post2",
    caption: "Early mornings are the edge most people miss.",
    likes: "9.8K",
    imgPlaceholder: "#D4AF37",
  },
  {
    id: "post3",
    caption: "Behind the camera is where the real story gets told.",
    likes: "21K",
    imgPlaceholder: "#C9A227",
  },
]

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] as const, delay: i * 0.1 },
  }),
}

export function ContentSection() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-12%" })

  return (
    <section
      id="content"
      ref={ref}
      className="section-pad bg-background-alt"
      aria-labelledby="content-heading"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeader
          eyebrow="Featured Content"
          title="Follow the Journey"
          subtitle="Raw footage, real transformations, and real talk — Coach Dharun breaks down training, nutrition, and mindset on YouTube @COACHDHARUN."
          id="content-heading"
        />

        {/* YouTube section */}
        <div className="mt-16">
          <div className="mb-6 flex items-center gap-3">
            <YoutubeIcon className="h-[18px] w-[18px] text-gold-muted" aria-hidden="true" />
            <p className="eyebrow text-foreground/80">Latest on YouTube</p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {youtubeVideos.map(({ id, title, views, duration }, i) => (
              <motion.div
                key={id + i}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                className="group overflow-hidden rounded-sm border border-gold/10 bg-card transition-all duration-300 gold-glow-hover"
              >
                {/* YouTube embed thumbnail */}
                <div className="relative aspect-video overflow-hidden">
                  <iframe
                    src={`https://www.youtube.com/embed/${id}`}
                    title={title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    loading="lazy"
                    className="h-full w-full border-0"
                  />
                </div>
                <div className="p-4">
                  <p className="font-sans text-sm font-medium leading-snug text-foreground/90 line-clamp-2">
                    {title}
                  </p>
                  <div className="mt-2 flex items-center justify-between">
                    <p className="font-sans text-xs text-muted-foreground">
                      {views}
                    </p>
                    <span className="rounded-full border border-gold/20 px-2 py-0.5 font-mono text-xs text-gold-muted">
                      {duration}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-6 text-center">
            <a
              href="https://www.youtube.com/c/COACHDHARUN"
              target="_blank"
              rel="noopener noreferrer"
              className="eyebrow inline-flex items-center gap-2 text-gold-muted transition-colors hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              Subscribe on YouTube @COACHDHARUN{" "}
              <ExternalLink size={12} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Instagram section */}
        <div className="mt-20">
          <div className="mb-6 flex items-center gap-3">
            <InstagramIcon className="h-[18px] w-[18px] text-gold-muted" aria-hidden="true" />
            <p className="eyebrow text-foreground/80">On Instagram @gym_nation_trichy_puthur</p>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {instagramPosts.map(({ id, caption, likes, imgPlaceholder }, i) => (
              <motion.a
                key={id}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                href="https://www.instagram.com/gym_nation_trichy_puthur?utm_source=ig_web_button_share_sheet&igsi=ZDNlZDc0MzIxNw=="
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram post: ${caption}`}
                className="group relative aspect-square overflow-hidden rounded-sm border border-gold/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                {/* Placeholder — replace with actual Instagram image */}
                <div
                  className="absolute inset-0 transition-transform duration-500 group-hover:scale-105"
                  style={{
                    background: `linear-gradient(135deg, ${imgPlaceholder}40, ${imgPlaceholder}15)`,
                  }}
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 flex flex-col items-start justify-end bg-background-alt/0 p-3 opacity-0 transition-all duration-300 group-hover:bg-background-alt/80 group-hover:opacity-100">
                  <p className="line-clamp-2 font-sans text-xs leading-snug text-foreground/90">
                    {caption}
                  </p>
                  <p className="eyebrow mt-1.5 text-gold-muted">
                    ♥ {likes}
                  </p>
                </div>
              </motion.a>
            ))}
          </div>

          <div className="mt-6 text-center">
            <a
              href="https://www.instagram.com/gym_nation_trichy_puthur?utm_source=ig_web_button_share_sheet&igsi=ZDNlZDc0MzIxNw=="
              target="_blank"
              rel="noopener noreferrer"
              className="eyebrow inline-flex items-center gap-2 text-gold-muted transition-colors hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              Follow @gym_nation_trichy_puthur on Instagram{" "}
              <ExternalLink size={12} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
