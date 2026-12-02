"use client"

import { useRef } from "react"
import Image from "next/image"
import { motion, useInView, type Variants } from "framer-motion"
import { BookOpen, ArrowRight } from "lucide-react"
import { SectionHeader } from "@/components/ui/section-header"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const topics = [
  {
    id: "strength",
    eyebrow: "Strength",
    name: "Weight Training",
    description:
      "Guides on progressive overload, compound lifts, and periodization. Learn how to build real strength and muscle without joint pain or injury.",
    highlight: true,
    image: "/images/services/service-3.jpg",
  },
  {
    id: "fat-loss",
    eyebrow: "Fat Loss",
    name: "Fat Loss & Recomposition",
    description:
      "The science of sustainable cutting and body recomposition — calorie deficits, HIIT strategies, and why crash diets always fail.",
    highlight: false,
    image: "/images/services/service-1.jpg",
  },
  {
    id: "transformation",
    eyebrow: "Case Studies",
    name: "Transformation Stories",
    description:
      "Real client case studies with data, timelines, and lessons. Documented transformations coached by Dharun — fat loss, muscle gain, health reversals.",
    highlight: false,
    image: "/images/services/service-4.jpg",
  },
  {
    id: "cardio",
    eyebrow: "Cardio",
    name: "Cardio & Endurance",
    description:
      "HIIT vs LISS, heart health, marathon conditioning, and dedicated cardio protocols to burn fat and improve cardiovascular performance.",
    highlight: false,
    image: "/images/services/service-2.jpg",
  },
  {
    id: "nutrition",
    eyebrow: "Nutrition",
    name: "Nutrition & Macros",
    description:
      "Practical meal planning without crash diets. TDEE calculation, macro splitting, and eating strategies built for real Indian lifestyles.",
    highlight: false,
    image: "/images/about/aboutGym.jpg",
  },
  {
    id: "recovery",
    eyebrow: "Wellness",
    name: "Recovery & Mobility",
    description:
      "Active recovery, flexibility training, yoga integration, and mobility protocols for long-term training sustainability and injury prevention.",
    highlight: false,
    image: "/images/services/service-5.jpg",
  },
]

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.25, 0.1, 0.25, 1] as const, delay: i * 0.09 },
  }),
}

export function ProgramsSection() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-10%" })

  return (
    <section
      id="programs"
      ref={ref}
      className="section-pad bg-background"
      aria-labelledby="programs-heading"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeader
          eyebrow="Content Categories"
          title="Topics I Cover"
          subtitle="Explore fitness articles, transformation case studies, and evidence-based nutrition guides — all written by Coach Dharun."
          id="programs-heading"
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {topics.map(
            (
              { id, eyebrow, name, description, highlight, image },
              i,
            ) => (
              <motion.article
                key={id}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                className={`group relative flex flex-col overflow-hidden rounded-sm border transition-all duration-300 ${
                  highlight
                    ? "border-gold/40 bg-card gold-glow"
                    : "border-gold/10 bg-card gold-glow-hover"
                }`}
                aria-label={`${name} topic`}
              >
                {highlight && (
                  <div className="absolute top-0 left-0 right-0 z-10 h-1 bg-gold-gradient" />
                )}

                {/* Topic image thumbnail */}
                {image && (
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-background-alt">
                    <Image
                      src={image}
                      alt={name}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
                    <span className="absolute top-3 left-3 rounded-sm bg-background-alt/85 px-2.5 py-1 font-display text-xs font-bold uppercase tracking-wider text-gold backdrop-blur-sm border border-gold/20">
                      {eyebrow}
                    </span>
                  </div>
                )}

                <div className="flex flex-1 flex-col p-6 pt-3">
                  <h3 className="font-display text-2xl font-black uppercase leading-tight text-foreground">
                    {name}
                  </h3>
                  <p
                    className="mt-3 font-sans text-sm leading-relaxed text-muted-foreground flex-1"
                    dangerouslySetInnerHTML={{ __html: description }}
                  />

                  <div className="mt-5">
                    <Button
                      asChild
                      variant="ghost"
                      className="group/btn -ml-2 px-2 py-1 font-sans text-xs text-gold-muted hover:text-gold hover:bg-gold/5"
                    >
                      <Link href="/#articles" className="flex items-center gap-1.5">
                        <BookOpen size={12} className="text-gold-muted" aria-hidden="true" />
                        Read Articles
                        <ArrowRight
                          size={12}
                          className="transition-transform duration-200 group-hover/btn:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                    </Button>
                  </div>
                </div>
              </motion.article>
            ),
          )}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.7, duration: 0.7 }}
          className="mt-12 text-center"
        >
          <Button
            asChild
            size="lg"
            className="bg-gold px-10 font-sans font-semibold text-background-alt hover:bg-gold-light shadow-[0_0_20px_rgba(212,175,55,0.25)]"
          >
            <Link href="/#articles">Explore All Articles</Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
