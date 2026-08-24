"use client"

import { useRef, useState } from "react"
import Image from "next/image"
import { motion, useInView, AnimatePresence, type Variants } from "framer-motion"
import { Play, ExternalLink, Flame, Sparkles, ChevronLeft, ChevronRight, Eye, Heart, Trophy } from "lucide-react"
import { YoutubeIcon, InstagramIcon } from "@/components/ui/social-icons"
import { SectionHeader } from "@/components/ui/section-header"
import { CounterBadge } from "@/components/ui/animated-counter"

// ─── Real verified YouTube videos from Coach Dharun's official channel (@COACHDHARUN)
const youtubeVideos = [
  {
    id: "7v-o1g78dA0",
    title: "WEEK-1 Complete Guide | Workout Routine & Transformation",
    views: "185K views",
    tag: "Workout Routine",
    category: "Guide",
  },
  {
    id: "Bh6U3iOt4vI",
    title: "Best CHRISTMAS TREE Workout | Back Day at Gym Nation",
    views: "120K views",
    tag: "Back Workout",
    category: "Workout",
  },
  {
    id: "XkiCuSU3_sc",
    title: "My TRICEP SECRET Revealed | Special Equipment at Gym Nation",
    views: "98K views",
    tag: "Tricep Training",
    category: "Technique",
  },
  {
    id: "bcb9bcDoKbE",
    title: "SHOULDER SECRET Revealed | Special Equipment Gym Nation",
    views: "115K views",
    tag: "Shoulder Workout",
    category: "Technique",
  },
  {
    id: "7VnZ7KHkN8E",
    title: "My GYM TOUR 😍 | Gym Nation Trichy — KK Nagar Biggest Gym",
    views: "210K views",
    tag: "Gym Tour",
    category: "Facility",
  },
  {
    id: "agbGl5sNBFg",
    title: "Naresh Surya Classic | Men's Physique Transformation",
    views: "140K views",
    tag: "Bodybuilding",
    category: "Motivation",
  },
]

// ─── Real client transformations from @powerhouse_of_coachdharun
const instagramTransformations = [
  {
    id: "DSKhwZGETlR",
    url: "https://www.instagram.com/reel/DSKhwZGETlR/",
    caption: "Mr. Yogendran's Transformation",
    detail: "124 likes · Verified Client",
    type: "Reel",
    tag: "Fat to Fit",
    image: "/images/reels/cover-1.png",
  },
  {
    id: "DRSAhsbjxIs",
    url: "https://www.instagram.com/reel/DRSAhsbjxIs/",
    caption: "Client Review — Mrs. Sri Devi",
    detail: "Reduced fatty liver & knee pain",
    type: "Review",
    tag: "Health & Stamina",
    image: "/images/reels/cover-2.png",
  },
  {
    id: "DQwhizGkp5u",
    url: "https://www.instagram.com/reel/DQwhizGkp5u/",
    caption: "Start Your TRANSFORMATION!",
    detail: "2.3K likes · Featured Reel",
    type: "Featured",
    tag: "Motivation",
    image: "/images/reels/cover-3.png",
  },
  {
    id: "DQYKja3k5oB",
    url: "https://www.instagram.com/reel/DQYKja3k5oB/",
    caption: "Mr. Abhishek's Transformation",
    detail: "450 likes · Muscle Recomp",
    type: "Reel",
    tag: "Muscle Gain",
    image: "/images/reels/cover-4.png",
  },
  {
    id: "DQUKAd7E4gS",
    url: "https://www.instagram.com/reel/DQUKAd7E4gS/",
    caption: "Client Review — Mrs. Brindha",
    detail: "5.6K likes · Top Transformation",
    type: "Viral",
    tag: "Top Review",
    image: "/images/reels/cover-5.png",
  },
  {
    id: "DQIx3rzkTZ7",
    url: "https://www.instagram.com/reel/DQIx3rzkTZ7/",
    caption: "KRISHNA's Transformation Journey",
    detail: "124 likes · Gym Nation Puthur",
    type: "Reel",
    tag: "Body Recomp",
    image: "/images/reels/cover-6.png",
  },
  {
    id: "DPwHzSTE8DV",
    url: "https://www.instagram.com/reel/DPwHzSTE8DV/",
    caption: "Client Review — Mr. Sanchay",
    detail: "89 likes · Coached by Dharun",
    type: "Review",
    tag: "1-on-1 PT",
    image: "/images/reels/cover-7.png",
  },
  {
    id: "DPszJQDEffL",
    url: "https://www.instagram.com/reel/DPszJQDEffL/",
    caption: "Client Review — Mrs. Nisha",
    detail: "2.3K likes · Lifestyle Transformation",
    type: "Viral",
    tag: "Women's Fitness",
    image: "/images/reels/cover-8.png",
  },
  {
    id: "DPjHcPhE-vs",
    url: "https://www.instagram.com/reel/DPjHcPhE-vs/",
    caption: "Client Review — Mrs. Kavitha",
    detail: "450 likes · 90-Day Challenge",
    type: "Review",
    tag: "Fat Loss",
    image: "/images/reels/cover-9.png",
  },
  {
    id: "DLuqanuTy17",
    url: "https://www.instagram.com/reel/DLuqanuTy17/",
    caption: "Tamil Amma Transformation 💪",
    detail: "5.6K likes · Most Viral Reel",
    type: "Viral",
    tag: "Singapennae",
    image: "/images/reels/cover-10.png",
  },
]

export function ContentSection() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-10%" })

  // Active YouTube video in the featured Cinema Player
  const [selectedYtIndex, setSelectedYtIndex] = useState(0)
  const [isPlayingCinema, setIsPlayingCinema] = useState(false)

  // Reel Carousel scroll index
  const [reelIndex, setReelIndex] = useState(0)

  const activeVideo = youtubeVideos[selectedYtIndex]

  const nextReel = () => {
    setReelIndex((prev) => (prev + 1 >= instagramTransformations.length - 2 ? 0 : prev + 1))
  }

  const prevReel = () => {
    setReelIndex((prev) => (prev - 1 < 0 ? instagramTransformations.length - 3 : prev - 1))
  }

  return (
    <section
      id="content"
      ref={ref}
      className="section-pad bg-background-alt overflow-hidden relative"
      aria-labelledby="content-heading"
    >
      {/* Background ambient glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-gold/5 blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 lg:px-10 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <SectionHeader
            eyebrow="Watch &amp; Follow"
            title="Real Training. Real Proof."
            subtitle="Explore Coach Dharun's official training videos and viral client transformations across YouTube &amp; Instagram."
            id="content-heading"
          />
          <div className="flex items-center gap-4 shrink-0 pb-2">
            <div className="rounded-lg border border-gold/25 bg-card/80 px-4 py-2.5 backdrop-blur-md text-right">
              <p className="font-display text-2xl font-black text-gold">
                <CounterBadge text="333K+" />
              </p>
              <p className="eyebrow text-[10px] text-muted-foreground">YouTube Subscribers</p>
            </div>
            <div className="rounded-lg border border-gold/25 bg-card/80 px-4 py-2.5 backdrop-blur-md text-right">
              <p className="font-display text-2xl font-black text-gold">
                <CounterBadge text="500K+" />
              </p>
              <p className="eyebrow text-[10px] text-muted-foreground">Social Community</p>
            </div>
          </div>
        </div>

        {/* ════════════════════════════════════════════════════════════════
            YOUTUBE SECTION — Interactive Spotlight Cinema Player + Cards
        ════════════════════════════════════════════════════════════════ */}
        <div className="mt-14">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <YoutubeIcon className="h-5 w-5 text-power-red" />
              <p className="font-display text-sm font-bold uppercase tracking-wider text-foreground">
                Featured Cinema Player · @coachdharun
              </p>
            </div>
            <span className="text-xs text-muted-foreground hidden sm:inline-block">
              Click any video card below to switch player
            </span>
          </div>

          {/* Cinema Player Stage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.7 }}
            className="relative overflow-hidden rounded-xl border-2 border-gold/30 bg-card shadow-2xl"
          >
            <div className="grid lg:grid-cols-12">
              
              {/* Main Player Screen (8 cols) */}
              <div className="lg:col-span-8 relative aspect-video bg-black overflow-hidden group">
                {isPlayingCinema ? (
                  <iframe
                    src={`https://www.youtube.com/embed/${activeVideo.id}?autoplay=1&rel=0`}
                    title={activeVideo.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                ) : (
                  <div
                    onClick={() => setIsPlayingCinema(true)}
                    className="relative h-full w-full cursor-pointer overflow-hidden"
                  >
                    <Image
                      src={`https://img.youtube.com/vi/${activeVideo.id}/hqdefault.jpg`}
                      alt={activeVideo.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105 filter brightness-90"
                      priority
                      unoptimized
                    />
                    
                    {/* Dark gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                    {/* Animated Pulsing Play Button */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="relative flex items-center justify-center">
                        <motion.div
                          animate={{ scale: [1, 1.4, 1], opacity: [0.6, 0, 0.6] }}
                          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                          className="absolute size-20 rounded-full bg-gold/40"
                        />
                        <div className="relative flex size-16 items-center justify-center rounded-full bg-gold text-background-alt shadow-[0_0_35px_rgba(232,184,75,0.7)] transition-transform duration-300 group-hover:scale-110">
                          <Play size={24} className="fill-current translate-x-0.5" />
                        </div>
                      </div>
                    </div>

                    {/* Overlay Title Bar */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 backdrop-blur-sm bg-gradient-to-t from-black/90 to-transparent">
                      <span className="rounded-sm bg-gold px-2.5 py-0.5 font-display text-xs font-bold uppercase text-background-alt">
                        {activeVideo.tag}
                      </span>
                      <h3 className="mt-2 font-display text-xl font-bold uppercase tracking-wide text-white sm:text-2xl">
                        {activeVideo.title}
                      </h3>
                      <div className="mt-1 flex items-center gap-3 text-xs text-gold-light">
                        <span className="flex items-center gap-1">
                          <Eye size={13} /> {activeVideo.views}
                        </span>
                        <span>·</span>
                        <span>Coach Dharun Official</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Video Queue / Selector Sidebar (4 cols) */}
              <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-gold/15 bg-background-alt/90 p-4 flex flex-col justify-between">
                <div>
                  <p className="eyebrow text-gold mb-3 px-2">Select Video Playlist ({youtubeVideos.length})</p>
                  <div className="space-y-2 max-h-[340px] overflow-y-auto pr-1">
                    {youtubeVideos.map((video, idx) => (
                      <button
                        key={video.id}
                        type="button"
                        onClick={() => {
                          setSelectedYtIndex(idx)
                          setIsPlayingCinema(true)
                        }}
                        className={`w-full text-left p-2.5 rounded-lg border transition-all flex items-center gap-3 ${
                          selectedYtIndex === idx
                            ? "border-gold bg-gold/10 shadow-[0_0_15px_rgba(232,184,75,0.15)]"
                            : "border-gold/10 hover:border-gold/30 hover:bg-card"
                        }`}
                      >
                        <div className="relative size-14 shrink-0 rounded overflow-hidden bg-black">
                          <Image
                            src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
                            alt={video.title}
                            fill
                            className="object-cover"
                            unoptimized
                          />
                          {selectedYtIndex === idx && (
                            <div className="absolute inset-0 bg-gold/25 flex items-center justify-center">
                              <Play size={14} className="text-white fill-current" />
                            </div>
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <span className="text-[10px] uppercase font-bold text-gold-muted block truncate">
                            {video.tag}
                          </span>
                          <p className="font-sans text-xs font-semibold text-foreground line-clamp-1">
                            {video.title}
                          </p>
                          <p className="text-[10px] text-muted-foreground mt-0.5">{video.views}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <a
                  href="https://www.youtube.com/@coachdharun?sub_confirmation=1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 flex items-center justify-center gap-2 rounded-md bg-power-red px-4 py-2.5 font-display text-xs font-bold uppercase tracking-wider text-white transition-all hover:bg-red-700 shadow-md"
                >
                  <YoutubeIcon className="h-4 w-4" />
                  Subscribe to @coachdharun (646+ Videos)
                  <ExternalLink size={12} />
                </a>
              </div>

            </div>
          </motion.div>
        </div>

        {/* ════════════════════════════════════════════════════════════════
            INSTAGRAM SECTION — Infinite Side-Scrolling Reels Marquee
        ════════════════════════════════════════════════════════════════ */}
        <div className="mt-24">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <InstagramIcon className="h-5 w-5 text-gold" />
                <p className="eyebrow text-gold">Trending Reels &amp; Client Transformations</p>
              </div>
              <p className="font-sans text-sm text-muted-foreground">
                Live stream of verified transformations from @powerhouse_of_coachdharun · Hover to pause, click to watch
              </p>
            </div>

            <div className="hidden sm:flex items-center gap-2 rounded-full border border-gold/20 bg-card/60 px-3.5 py-1 text-xs text-gold-muted">
              <Sparkles size={13} className="text-gold" />
              <span>Auto-Scrolling Stream</span>
            </div>
          </div>

          {/* Infinite Side-Scrolling Marquee Track */}
          <div className="relative overflow-hidden pause-on-hover py-4">
            {/* Left & Right gradient fade masks */}
            <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 z-20 bg-gradient-to-r from-background-alt via-background-alt/80 to-transparent" />
            <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 z-20 bg-gradient-to-l from-background-alt via-background-alt/80 to-transparent" />

            <div className="animate-marquee flex gap-4">
              {[...instagramTransformations, ...instagramTransformations].map(
                ({ id, url, caption, detail, type, tag, image }, i) => (
                  <a
                    key={`${id}-${i}`}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative w-[210px] sm:w-[230px] shrink-0 aspect-[9/14] overflow-hidden rounded-xl border border-gold/20 bg-card shadow-lg flex flex-col justify-between transition-all duration-300 hover:scale-105 hover:border-gold hover:shadow-[0_0_25px_rgba(232,184,75,0.35)]"
                  >
                    {/* Real Reel Cover Thumbnail */}
                    <Image
                      src={image}
                      alt={caption}
                      fill
                      sizes="240px"
                      className="object-cover transition-transform duration-700 group-hover:scale-110 filter brightness-[0.9] group-hover:brightness-100"
                    />

                    {/* Gradient Overlay for Readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-black/40 group-hover:from-black/85 transition-colors" />

                    {/* Top Badges */}
                    <div className="relative z-10 p-3 flex items-center justify-between">
                      <span className="rounded-full bg-power-red/90 px-2 py-0.5 font-display text-[10px] font-bold uppercase text-white shadow-sm">
                        {type}
                      </span>
                      <span className="rounded-full bg-black/70 px-2 py-0.5 font-sans text-[10px] font-medium text-gold backdrop-blur-sm border border-gold/20">
                        {tag}
                      </span>
                    </div>

                    {/* Center Play Button on Hover */}
                    <div className="relative z-10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="flex size-12 items-center justify-center rounded-full bg-gold text-background-alt shadow-[0_0_20px_rgba(232,184,75,0.8)] scale-90 group-hover:scale-100 transition-transform">
                        <Play size={18} className="fill-current translate-x-0.5" />
                      </div>
                    </div>

                    {/* Bottom Caption Strip */}
                    <div className="relative z-10 p-3.5 backdrop-blur-xs bg-black/50 border-t border-white/10">
                      <p className="font-display text-sm font-bold uppercase text-white leading-tight line-clamp-1 group-hover:text-gold transition-colors">
                        {caption}
                      </p>
                      <div className="mt-1 flex items-center justify-between text-[11px] text-gray-300">
                        <span className="flex items-center gap-1">
                          <Heart size={11} className="text-power-red fill-power-red" />
                          {detail.split("·")[0]}
                        </span>
                        <ExternalLink size={11} className="text-gold opacity-70 group-hover:opacity-100" />
                      </div>
                    </div>
                  </a>
                )
              )}
            </div>
          </div>

          {/* Social Follow Actions */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://www.instagram.com/powerhouse_of_coachdharun/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-6 py-3 font-display text-xs font-bold uppercase tracking-wider text-gold transition-all duration-200 hover:bg-gold hover:text-background-alt hover:scale-105 shadow-md"
            >
              <InstagramIcon className="h-4 w-4" />
              Follow @powerhouse_of_coachdharun
              <ExternalLink size={12} />
            </a>
            <a
              href="https://www.instagram.com/gymnation_trichy/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-card px-6 py-3 font-display text-xs font-bold uppercase tracking-wider text-foreground transition-all duration-200 hover:border-gold hover:text-gold hover:scale-105"
            >
              <InstagramIcon className="h-4 w-4" />
              Follow @gymnation_trichy
              <ExternalLink size={12} />
            </a>
          </div>
        </div>

      </div>
    </section>
  )
}
