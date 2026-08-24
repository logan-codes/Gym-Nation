"use client"

import { useRef, useState } from "react"
import Image from "next/image"
import { motion, useInView, type Variants } from "framer-motion"
import { ExternalLink, Play, Users, TrendingUp } from "lucide-react"
import { YoutubeIcon, InstagramIcon } from "@/components/ui/social-icons"
import { SectionHeader } from "@/components/ui/section-header"

// ─── Real data scraped from Coach Dharun's YouTube channel (@COACHDHARUN)
// Channel: 333K subscribers · 646 videos · youtube.com/c/COACHDHARUN
const youtubeVideos = [
  {
    id: "PPoSlgPFE7I",
    title: "Want V-Taper Back? Then Avoid This Mistake",
    views: "150K views",
    tag: "Back Training",
  },
  {
    id: "Nq5dJpx07Do",
    title: "Chest Day Blast with Yuvaprakash | Gym Nation",
    views: "65K views",
    tag: "Chest Day",
  },
  {
    id: "gis2ehIgK0g",
    title: "Need Perfect Chest? Why Your Chest Muscle Is Weak?",
    views: "50K views",
    tag: "Chest Training",
  },
  {
    id: "gRY7yNWKs2c",
    title: "Your Triceps Are Not Growing Because of This",
    views: "45K views",
    tag: "Arms",
  },
  {
    id: "wRLvptD7_eY",
    title: "My Gym Tour | Posing Session | Coach Dharun",
    views: "40K views",
    tag: "Gym Tour",
  },
  {
    id: "SZQ2WKmh5eQ",
    title: "Bicep Secret — Are You Doing This to Grow Your Biceps?",
    views: "40K views",
    tag: "Biceps",
  },
]

// ─── Real client transformations — scraped live from gymnationtrichy.com
// All 10 reels from @powerhouse_of_coachdharun with real downloaded cover thumbnails
const instagramTransformations = [
  {
    id: "DSKhwZGETlR",
    url: "https://www.instagram.com/reel/DSKhwZGETlR/",
    caption: "Mr. Yogendran's Transformation",
    detail: "124 likes · Reel",
    type: "Reel",
    accent: "#E8B84B",
    image: "/images/reels/cover-1.png",
  },
  {
    id: "DRSAhsbjxIs",
    url: "https://www.instagram.com/reel/DRSAhsbjxIs/",
    caption: "Client Review — Mrs. Sri Devi",
    detail: "Reduced fatty liver & knee pain · 89 likes",
    type: "Reel",
    accent: "#E8321A",
    image: "/images/reels/cover-2.png",
  },
  {
    id: "DQwhizGkp5u",
    url: "https://www.instagram.com/reel/DQwhizGkp5u/",
    caption: "Start Your TRANSFORMATION!",
    detail: "2.3K likes · Featured Reel",
    type: "Reel",
    accent: "#C8860B",
    image: "/images/reels/cover-3.png",
  },
  {
    id: "DQYKja3k5oB",
    url: "https://www.instagram.com/reel/DQYKja3k5oB/",
    caption: "Mr. Abhishek's Transformation",
    detail: "450 likes · Reel",
    type: "Reel",
    accent: "#E8B84B",
    image: "/images/reels/cover-4.png",
  },
  {
    id: "DQUKAd7E4gS",
    url: "https://www.instagram.com/reel/DQUKAd7E4gS/",
    caption: "Client Review — Mrs. Brindha",
    detail: "5.6K likes · Top Reel",
    type: "Reel",
    accent: "#E8321A",
    image: "/images/reels/cover-5.png",
  },
  {
    id: "DQIx3rzkTZ7",
    url: "https://www.instagram.com/reel/DQIx3rzkTZ7/",
    caption: "KRISHNA's Transformation Journey",
    detail: "124 likes · Reel",
    type: "Reel",
    accent: "#C8860B",
    image: "/images/reels/cover-6.png",
  },
  {
    id: "DPwHzSTE8DV",
    url: "https://www.instagram.com/reel/DPwHzSTE8DV/",
    caption: "Client Review — Mr. Sanchay",
    detail: "89 likes · Trained by @coach_dharun",
    type: "Reel",
    accent: "#E8B84B",
    image: "/images/reels/cover-7.png",
  },
  {
    id: "DPszJQDEffL",
    url: "https://www.instagram.com/reel/DPszJQDEffL/",
    caption: "Client Review — Mrs. Nisha",
    detail: "2.3K likes · Reel",
    type: "Reel",
    accent: "#E8321A",
    image: "/images/reels/cover-8.png",
  },
  {
    id: "DPjHcPhE-vs",
    url: "https://www.instagram.com/reel/DPjHcPhE-vs/",
    caption: "Client Review — Mrs. Kavitha",
    detail: "450 likes · Reel",
    type: "Reel",
    accent: "#C8860B",
    image: "/images/reels/cover-9.png",
  },
  {
    id: "DLuqanuTy17",
    url: "https://www.instagram.com/reel/DLuqanuTy17/",
    caption: "Tamil Amma Transformation 💪",
    detail: "5.6K likes · Most Viral Reel",
    type: "Reel",
    accent: "#E8B84B",
    image: "/images/reels/cover-10.png",
  },
]

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const, delay: i * 0.08 },
  }),
}

function YouTubeCard({
  id,
  title,
  views,
  tag,
  index,
  isInView,
}: {
  id: string
  title: string
  views: string
  tag: string
  index: number
  isInView: boolean
}) {
  const [playing, setPlaying] = useState(false)
  const thumbUrl = `https://img.youtube.com/vi/${id}/hqdefault.jpg`

  return (
    <motion.div
      custom={index}
      variants={fadeUp}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className="group overflow-hidden rounded-sm border border-gold/15 bg-card transition-all duration-300 gold-glow-hover"
    >
      <div className="relative aspect-video overflow-hidden bg-background-alt">
        {playing ? (
          <iframe
            src={`https://www.youtube.com/embed/${id}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="h-full w-full border-0"
          />
        ) : (
          <>
            {/* Real YouTube thumbnail */}
            <Image
              src={thumbUrl}
              alt={title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              unoptimized
            />
            {/* Play button overlay */}
            <button
              onClick={() => setPlaying(true)}
              aria-label={`Play: ${title}`}
              className="absolute inset-0 flex items-center justify-center bg-black/30 transition-all duration-200 hover:bg-black/50"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gold/90 shadow-[0_0_25px_rgba(232,184,75,0.5)] transition-transform duration-200 hover:scale-110">
                <Play
                  size={22}
                  className="ml-1 text-background-alt"
                  fill="currentColor"
                  aria-hidden="true"
                />
              </div>
            </button>
            {/* View count badge */}
            <div className="absolute bottom-2 right-2 rounded-sm bg-black/70 px-2 py-0.5">
              <span className="font-sans text-xs text-foreground/80">{views}</span>
            </div>
          </>
        )}
      </div>

      <div className="p-4">
        <span className="eyebrow text-power-red mb-1 block">{tag}</span>
        <p className="font-sans text-sm font-semibold leading-snug text-foreground/90 line-clamp-2">
          {title}
        </p>
        <a
          href={`https://www.youtube.com/watch?v=${id}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-1.5 font-sans text-xs text-gold-muted transition-colors hover:text-gold"
        >
          Watch on YouTube
          <ExternalLink size={11} aria-hidden="true" />
        </a>
      </div>
    </motion.div>
  )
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
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Featured Content"
            title="Watch & Follow"
            subtitle="333K+ subscribers. Real training. Real results. No fluff."
            id="content-heading"
          />
          {/* Channel stats */}
          <div className="flex items-center gap-6 pb-1 shrink-0">
            <div className="text-center">
              <p className="font-display text-2xl font-black text-gold-gradient">333K+</p>
              <p className="eyebrow text-muted-foreground">Subscribers</p>
            </div>
            <div className="text-center">
              <p className="font-display text-2xl font-black text-gold-gradient">646</p>
              <p className="eyebrow text-muted-foreground">Videos</p>
            </div>
          </div>
        </div>

        {/* ── YouTube Videos ───────────────────────────────────────────── */}
        <div className="mt-12">
          <div className="mb-5 flex items-center gap-3">
            <YoutubeIcon className="h-[18px] w-[18px] text-power-red" aria-hidden="true" />
            <p className="eyebrow text-foreground/80">Top Videos · @COACHDHARUN</p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {youtubeVideos.map((video, i) => (
              <YouTubeCard
                key={video.id}
                {...video}
                index={i}
                isInView={isInView}
              />
            ))}
          </div>

          <div className="mt-7 text-center">
            <a
              href="https://www.youtube.com/c/COACHDHARUN"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-sm border border-gold/20 bg-card px-6 py-3 font-display text-sm font-bold uppercase tracking-widest text-gold-muted transition-all duration-200 hover:border-gold/40 hover:text-gold gold-glow-hover"
            >
              <YoutubeIcon className="h-4 w-4" aria-hidden="true" />
              See All 646 Videos on YouTube
              <ExternalLink size={12} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* ── Instagram Transformations ────────────────────────────────── */}
        <div className="mt-20">
          <div className="mb-2 flex items-center gap-3">
            <InstagramIcon className="h-[18px] w-[18px] text-gold-muted" aria-hidden="true" />
            <p className="eyebrow text-foreground/80">Client Transformations · @powerhouse_of_coachdharun</p>
          </div>
          <p className="mb-6 font-sans text-sm text-muted-foreground">
            Real members. Real results. 10 verified transformations — documented on Instagram by Coach Dharun.
          </p>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {instagramTransformations.map(({ id, url, caption, detail, type, accent, image }, i) => (
              <motion.a
                key={id}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${caption}: ${detail}`}
                className="group relative aspect-square overflow-hidden rounded-sm border border-gold/10 bg-background-alt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                {/* Real Reel Cover Thumbnail */}
                <Image
                  src={image}
                  alt={caption}
                  fill
                  sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 20vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Subtle dark gradient overlay for text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-background-alt/90 via-background-alt/20 to-transparent" />

                {/* Diagonal stripe pattern for gym texture */}
                <div className="absolute inset-0 stripe-accent opacity-60" />

                {/* Type badge */}
                <div className="absolute top-3 left-3 flex items-center gap-1.5">
                  <span
                    className="rounded-sm px-2 py-0.5 font-display text-xs font-bold uppercase"
                    style={{
                      background: type === "Reel" ? "rgba(232,50,26,0.85)" : "rgba(232,184,75,0.85)",
                      color: "#080909",
                    }}
                  >
                    {type}
                  </span>
                </div>

                {/* Content overlay */}
                <div className="absolute inset-0 flex flex-col items-start justify-end bg-gradient-to-t from-background-alt/95 via-background-alt/40 to-transparent p-4 translate-y-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <p className="font-display text-sm font-black uppercase leading-tight text-foreground">
                    {caption}
                  </p>
                  <p className="eyebrow mt-1" style={{ color: accent }}>
                    {detail}
                  </p>
                </div>

                {/* Always-visible bottom strip */}
                <div className="absolute bottom-0 left-0 right-0 border-t border-gold/10 bg-background-alt/70 px-3 py-2 backdrop-blur-sm">
                  <p className="font-sans text-xs text-foreground/75 line-clamp-1">{caption}</p>
                </div>

                {/* External link icon on hover */}
                <div className="absolute top-3 right-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  <ExternalLink size={14} className="text-foreground/60" />
                </div>
              </motion.a>
            ))}
          </div>

          <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <a
              href="https://www.instagram.com/powerhouse_of_coachdharun/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-sm border border-gold/20 bg-card px-6 py-3 font-display text-sm font-bold uppercase tracking-widest text-gold-muted transition-all duration-200 hover:border-gold/40 hover:text-gold gold-glow-hover"
            >
              <InstagramIcon className="h-4 w-4" aria-hidden="true" />
              Follow @powerhouse_of_coachdharun
              <ExternalLink size={12} aria-hidden="true" />
            </a>
            <a
              href="https://www.instagram.com/gymnation_trichy/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-sm border border-gold/20 bg-card px-6 py-3 font-display text-sm font-bold uppercase tracking-widest text-gold-muted transition-all duration-200 hover:border-gold/40 hover:text-gold gold-glow-hover"
            >
              <InstagramIcon className="h-4 w-4" aria-hidden="true" />
              @gymnation_trichy
              <ExternalLink size={12} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* ── Channel CTA Banner ───────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.7 }}
          className="mt-16 flex flex-col items-center justify-between gap-6 rounded-sm border border-gold/15 bg-card p-8 text-center sm:flex-row sm:text-left stripe-accent"
        >
          <div className="flex items-center gap-5">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-sm border border-gold/20 bg-background-alt">
              <TrendingUp size={24} className="text-gold" aria-hidden="true" />
            </div>
            <div>
              <p className="font-display text-lg font-black uppercase text-foreground">
                Join 333K+ Training with Coach Dharun
              </p>
              <p className="mt-0.5 font-sans text-sm text-muted-foreground">
                Subscribe for weekly workouts, nutrition tips &amp; transformation content
              </p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Users size={13} aria-hidden="true" />
              <span className="font-sans text-xs">333K subscribers</span>
            </div>
            <a
              href="https://www.youtube.com/c/COACHDHARUN"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm bg-gold px-6 py-2.5 font-display text-sm font-black uppercase tracking-widest text-background-alt transition-all duration-200 hover:bg-gold-light shadow-[0_0_20px_rgba(232,184,75,0.3)]"
            >
              Subscribe
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
