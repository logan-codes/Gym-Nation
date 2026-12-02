"use client"

import * as React from "react"
import Image from "next/image"
import { motion, AnimatePresence, useInView, type Variants } from "framer-motion"
import {
  BookOpen,
  Clock,
  ArrowRight,
  Sparkles,
  Filter,
  Search,
  X,
  Share2,
  CheckCircle2,
  Bookmark,
  TrendingUp,
  Flame,
  ChevronRight,
  User,
} from "lucide-react"
import { SectionHeader } from "@/components/ui/section-header"
import { Button } from "@/components/ui/button"

export interface ArticleContent {
  id: string
  title: string
  subtitle: string
  category: "Workouts" | "Nutrition Science" | "Transformation Breakdowns" | "Mindset & Recovery"
  excerpt: string
  readTime: string
  date: string
  image: string
  slug: string
  badgeColor: string
  isFeatured?: boolean
  views: string
  keyTakeaways: string[]
  contentSections: {
    heading: string
    paragraphs: string[]
    bullets?: string[]
  }[]
  authorNote: string
}

export const articlesData: ArticleContent[] = [
  {
    id: "progressive-overload",
    title: "The Mathematical Law of Progressive Overload",
    subtitle: "Why 90% of Gym Lifters Plateau After Year One — And How to Break Through",
    category: "Workouts",
    excerpt:
      "Hypertrophy is not random. It is a precise mechanical response to progressive tension. Here is the periodization framework I use to pack on real muscle without joint breakdown.",
    readTime: "7 min read",
    date: "Aug 2026",
    image: "/images/services/service-3.jpg",
    slug: "mathematical-law-progressive-overload",
    badgeColor: "border-gold/40 bg-gold/10 text-gold",
    isFeatured: true,
    views: "24.5K",
    keyTakeaways: [
      "Track load, reps, and tempo — if volume doesn't increase over 6 weeks, muscle won't grow.",
      "The 'Double Progression Model' is the most reliable strategy for natural lifters.",
      "RPE 7-9 is the golden hypertrophy zone; training to true failure on every set causes systemic fatigue without extra gains.",
    ],
    contentSections: [
      {
        heading: "1. The Tension Equation",
        paragraphs: [
          "When you lift a weight, your central nervous system recruits motor units based on the load required. The highest-threshold motor units (Type IIx muscle fibers) are only recruited when the tension is sufficiently high or fatigue accumulates near muscular failure.",
          "Most lifters make the mistake of constantly changing exercises every week in pursuit of 'muscle confusion'. Muscle confusion is a myth — what muscles actually respond to is mechanical tension systematically increased over time.",
        ],
        bullets: [
          "Week 1: 80kg x 8 reps (Total: 640kg)",
          "Week 2: 80kg x 9 reps (Total: 720kg)",
          "Week 3: 80kg x 10 reps (Total: 800kg)",
          "Week 4: Increase load to 82.5kg and reset to 8 reps.",
        ],
      },
      {
        heading: "2. The Double Progression Method",
        paragraphs: [
          "Instead of adding weight each workout, fix your target rep range (e.g., 8–12 reps). Only increase the barbell load once you can perform the top of the rep range with pristine biomechanical form across all working sets.",
          "This guarantees that your strength gains are structural and muscular, not compensation from bad posture or momentum.",
        ],
      },
      {
        heading: "3. Deload Protocol",
        paragraphs: [
          "Every 6 to 8 weeks of hard progressive loading, reduce volume by 40% while maintaining intensity for one week. This resets neuromuscular fatigue and prevents tendonitis, allowing your next training block to reach new personal records.",
        ],
      },
    ],
    authorNote:
      "I built this exact framework coaching student athletes at Bishop Heber College and tested it on 300+ transformations in Trichy. Follow the math, trust the process.",
  },
  {
    id: "ameer-khan-case-study",
    title: "How Ameer Khan Lost 13kg in 90 Days Without Starving",
    subtitle: "A Complete Metric-by-Metric Breakdown: From 98kg to 85kg",
    category: "Transformation Breakdowns",
    excerpt:
      "No extreme juice cleanses. No 2-hour daily cardio. Just calculated energy deficit, 1.8g protein per kg, and 4 high-intensity resistance sessions per week.",
    readTime: "6 min read",
    date: "Jul 2026",
    image: "/images/services/service-1.jpg",
    slug: "ameer-khan-13kg-fat-loss-case-study",
    badgeColor: "border-power-red/40 bg-power-red/10 text-power-red",
    views: "31.2K",
    keyTakeaways: [
      "Targeted 500 kcal daily deficit with zero crash restriction.",
      "Strength training preserved lean mass while body fat plummeted from 28% to 17%.",
      "Traditional South Indian carbohydrates (rice, idli) were budgeted, not eliminated.",
    ],
    contentSections: [
      {
        heading: "The Baseline Assessment",
        paragraphs: [
          "When Ameer walked into Gym Nation, his starting weight was 98kg with a BMI of 31.4. He had tried intermittent fasting and drastic carb cuts in the past, only to rebound back with increased hunger.",
          "Our first step was calculating his true TDEE: 2,750 kcal. We set his target intake at 2,200 kcal — comfortable, energizing, and sustainable.",
        ],
      },
      {
        heading: "The Nutrition Strategy",
        paragraphs: [
          "We prioritized 160g of daily protein using chicken breast, eggs, Greek yogurt, and Myprotein whey isolate. Carbohydrates were kept at 220g daily, ensuring high glycogen levels for intense lifting sessions.",
        ],
        bullets: [
          "Meal 1: 4 egg whites + 2 whole eggs + 2 slices brown toast",
          "Meal 2: 150g grilled chicken + 150g steamed rice + raw veggies",
          "Pre-Workout: 1 banana + black coffee",
          "Post-Workout: 1 scoop Whey Isolate + 300ml water",
          "Meal 3: 200g Paneer / Fish + seasonal vegetable stir-fry",
        ],
      },
      {
        heading: "The 90-Day Outcome",
        paragraphs: [
          "Ameer dropped from 98kg to 85kg while actually increasing his bench press from 60kg to 85kg. His waist reduced by 5 inches, and his energy levels throughout the workday doubled.",
        ],
      },
    ],
    authorNote:
      "Fat loss is about consistency over intensity. When you stop demonizing food and manage your energy balance, results become guaranteed.",
  },
  {
    id: "complete-tdee-guide",
    title: "The Ultimate TDEE & Calorie Calibration Guide",
    subtitle: "Stop Guessing Your Maintenance — Calculate Exact Macros for Indian Diets",
    category: "Nutrition Science",
    excerpt:
      "Most online calculators fail Indian dietary structures because they overlook ghee, oil density, and high-carb density. Learn how to calibrate your true caloric expenditure.",
    readTime: "8 min read",
    date: "Jun 2026",
    image: "/images/about/aboutGym.jpg",
    slug: "complete-tdee-calorie-macro-guide",
    badgeColor: "border-emerald-500/40 bg-emerald-500/10 text-emerald-400",
    views: "19.8K",
    keyTakeaways: [
      "BMR (Basal Metabolic Rate) accounts for 60-70% of total daily burn.",
      "NEAT (Non-Exercise Activity Thermogenesis) is the secret weapon for effortless cutting.",
      "Track cooking oils with precision — a tablespoon of unmeasured oil is 120 stealth calories.",
    ],
    contentSections: [
      {
        heading: "Mifflin-St Jeor Formula Explained",
        paragraphs: [
          "For men: BMR = (10 × weight in kg) + (6.25 × height in cm) - (5 × age in years) + 5",
          "For women: BMR = (10 × weight in kg) + (6.25 × height in cm) - (5 × age in years) - 161",
          "Multiply your BMR by your physical activity multiplier to establish your baseline Total Daily Energy Expenditure (TDEE).",
        ],
      },
      {
        heading: "Macro Splitting Guidelines",
        paragraphs: [
          "Protein: 1.6g to 2.2g per kg of total body weight.",
          "Fats: 0.7g to 1.0g per kg of body weight (vital for hormonal health and joint lubrication).",
          "Carbohydrates: Fill the remaining caloric allocation.",
        ],
      },
    ],
    authorNote:
      "Use our free formula to find your starting number, track weight daily for 14 days, and adjust by 100-150 kcal based on real weekly median trends.",
  },
  {
    id: "christmas-tree-back",
    title: "The Christmas Tree Back Workout Breakdown",
    subtitle: "Biomechanical Secrets for Lower Lat Density & Spinal Erector Thickness",
    category: "Workouts",
    excerpt:
      "A wide upper back gives width, but a deeply etched 'Christmas Tree' lower lat and erector complex is what separates championship physiques from ordinary lifters.",
    readTime: "6 min read",
    date: "May 2026",
    image: "/images/services/service-4.jpg",
    slug: "christmas-tree-back-workout-guide",
    badgeColor: "border-gold/40 bg-gold/10 text-gold",
    views: "28.4K",
    keyTakeaways: [
      "Drive with the elbows, not the forearms, to eliminate bicep dominance.",
      "Neutral-grip close pull-downs target iliac lat fibers where standard wide grips miss.",
      "Chest-supported T-bar rows allow maximal upper back loading without spinal shear fatigue.",
    ],
    contentSections: [
      {
        heading: "Exercise Selection & Angles",
        paragraphs: [
          "1. Single-Arm Low Cable Row (Iliac Lat Bias) — 3 sets x 10–12 reps with a 2-second peak contraction.",
          "2. Chest-Supported T-Bar Row (Mid-Trap & Rhomboids) — 4 sets x 8–10 reps progressive overload.",
          "3. Kelso Shrugs on Incline Bench — 3 sets x 15 reps for lower trap activation.",
          "4. 45-Degree Hyperextensions with Barbell Load — 3 sets x 12 reps for spinal erectors.",
        ],
      },
    ],
    authorNote:
      "Form over ego. Lower the weight by 10kg and focus on pulling the humerus into your hip crease. Feel the difference immediately.",
  },
  {
    id: "fatty-liver-reversal",
    title: "Grade-2 Fatty Liver to Complete Reversal",
    subtitle: "Mrs. Sri Devi's 6-Month Protocol: Anti-Inflammatory Training & Nutrition",
    category: "Transformation Breakdowns",
    excerpt:
      "How progressive resistance training and visceral fat reduction cleared chronic knee pain, stabilized liver enzyme levels, and restored metabolic flexibility.",
    readTime: "5 min read",
    date: "Apr 2026",
    image: "/images/services/service-2.jpg",
    slug: "fatty-liver-reversal-case-study",
    badgeColor: "border-power-red/40 bg-power-red/10 text-power-red",
    views: "42.1K",
    keyTakeaways: [
      "Visceral fat around organs drops first when a moderate caloric deficit is paired with strength training.",
      "Eliminating ultra-processed seed oils and liquid sugars reduced liver enzymes (ALT/AST) back into healthy ranges.",
      "Low-impact resistance movements rebuilt cartilage support around the knees.",
    ],
    contentSections: [
      {
        heading: "The Medical Diagnosis",
        paragraphs: [
          "Mrs. Sri Devi came to us with elevated SGPT/SGOT levels and persistent knee arthritis that made climbing stairs painful. Rather than prescribing aggressive cardio that would damage her joints, we placed her on a structured machine-based resistance program.",
        ],
      },
    ],
    authorNote:
      "Fitness is healthcare. Watching clients get their medical reports cleared by doctors is the greatest reward of coaching.",
  },
  {
    id: "biomechanical-mistakes",
    title: "5 Biomechanical Mistakes I See Every Single Day",
    subtitle: "Fix These Subtle Form Faults Before They Turn Into Chronic Injuries",
    category: "Mindset & Recovery",
    excerpt:
      "Shoulder impingement on bench press, knee valgus on squats, and spinal flexion on deadlifts. Here are the immediate cues to bulletproof your joints.",
    readTime: "5 min read",
    date: "Mar 2026",
    image: "/images/services/service-5.jpg",
    slug: "5-biomechanical-mistakes-to-fix",
    badgeColor: "border-sky-400/40 bg-sky-400/10 text-sky-400",
    views: "16.7K",
    keyTakeaways: [
      "Tuck elbows at 45 degrees during pressing to save your rotator cuff.",
      "Root your feet with the 'tripod foot' principle to stop knee collapse.",
      "Engage your lats as a natural spinal brace before initiating any pull from the floor.",
    ],
    contentSections: [
      {
        heading: "The 5 Key Fixes",
        paragraphs: [
          "1. Bench Press: Flaring elbows at 90 degrees causes subacromial impingement. Retract and depress scapulae, tuck elbows at 45–60 degrees.",
          "2. Squat: Knees caving inward (valgus collapse) indicates weak glute medius activation. Screw your feet outward into the ground.",
          "3. Lateral Raises: Leading with the wrists rather than the elbows shifts tension into the traps. Think 'pouring water from a jug'.",
          "4. Lat Pulldown: Yanking the bar behind the neck damages cervical spine posture. Pull to the upper clavicle with a slight 10-degree lean.",
          "5. Deadlift: Jerking the barbell off the floor causes bicep tears. Pull the slack out of the barbell first, create leg tension, then push the world away.",
        ],
      },
    ],
    authorNote:
      "Longevity is everything. If you cannot train when you are 50, you are training wrong today. Lift with anatomical respect.",
  },
]

const categories = [
  "All",
  "Workouts",
  "Nutrition Science",
  "Transformation Breakdowns",
  "Mindset & Recovery",
] as const
type CategoryFilter = (typeof categories)[number]

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: i * 0.08 },
  }),
  exit: { opacity: 0, scale: 0.96, transition: { duration: 0.2 } },
}

export function ArticlesSection() {
  const ref = React.useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-8%" })
  const [activeCategory, setActiveCategory] = React.useState<CategoryFilter>("All")
  const [searchQuery, setSearchQuery] = React.useState("")
  const [selectedArticle, setSelectedArticle] = React.useState<ArticleContent | null>(null)
  const [copiedSlug, setCopiedSlug] = React.useState<string | null>(null)

  // Filter logic
  const filteredArticles = React.useMemo(() => {
    return articlesData.filter((article) => {
      const matchesCategory =
        activeCategory === "All" || article.category === activeCategory
      const matchesSearch =
        searchQuery.trim() === "" ||
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.category.toLowerCase().includes(searchQuery.toLowerCase())
      return matchesCategory && matchesSearch
    })
  }, [activeCategory, searchQuery])

  // Featured article (first in list or flagged)
  const featuredArticle = articlesData[0]

  const handleShare = (article: ArticleContent) => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(`${window.location.origin}/#articles`)
      setCopiedSlug(article.id)
      setTimeout(() => setCopiedSlug(null), 2500)
    }
  }

  // Keyboard close for modal
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedArticle(null)
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  return (
    <section
      id="articles"
      ref={ref}
      className="section-pad bg-background relative overflow-hidden"
      aria-labelledby="articles-heading"
    >
      {/* Background ambient lighting effects */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-gold/5 blur-[160px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[500px] h-[500px] bg-power-red/5 blur-[160px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 lg:px-10 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 border-b border-gold/15 pb-8">
          <SectionHeader
            eyebrow="Evidence-Based Editorial"
            title="The Fitness Journal."
            subtitle="No bro-science. No gimmicks. Deep-dive training breakdowns, nutrition science, and documented transformation data written by Coach Dharun."
            id="articles-heading"
          />

          {/* Search bar */}
          <div className="relative w-full lg:w-80 shrink-0">
            <Search
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gold-muted pointer-events-none"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search guides, workouts, diet..."
              className="w-full rounded-full border border-gold/25 bg-card/80 py-2.5 pl-10 pr-4 font-sans text-xs text-foreground placeholder:text-muted-foreground focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold backdrop-blur-md transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        {/* ── Featured Spotlight Banner ────────────────────────────── */}
        {activeCategory === "All" && !searchQuery && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.75, delay: 0.1 }}
            className="mt-10 relative overflow-hidden rounded-2xl border-2 border-gold/40 bg-gradient-to-r from-card via-card/90 to-background-alt p-6 sm:p-8 lg:p-10 shadow-[0_0_40px_rgba(232,184,75,0.15)] group"
          >
            <div className="absolute top-0 right-0 size-64 bg-gold/10 blur-3xl pointer-events-none" />

            <div className="grid lg:grid-cols-12 gap-8 items-center">
              {/* Left Details */}
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-gold px-3 py-1 font-display text-xs font-bold uppercase tracking-wider text-background-alt shadow-md">
                    <Flame size={13} className="fill-current" />
                    Featured Masterclass
                  </span>
                  <span className="rounded-full border border-gold/30 bg-gold/5 px-3 py-1 text-xs font-semibold text-gold">
                    {featuredArticle.category}
                  </span>
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Clock size={12} className="text-gold-muted" />
                    {featuredArticle.readTime}
                  </span>
                </div>

                <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black uppercase text-foreground leading-[0.98] group-hover:text-gold transition-colors">
                  {featuredArticle.title}
                </h3>

                <p className="font-sans text-sm sm:text-base text-muted-foreground leading-relaxed">
                  {featuredArticle.subtitle}
                </p>

                <div className="pt-2 flex items-center gap-4">
                  <Button
                    type="button"
                    onClick={() => setSelectedArticle(featuredArticle)}
                    className="bg-gold px-7 py-5 font-display text-xs font-bold uppercase tracking-wider text-background-alt hover:bg-gold-light transition-all shadow-[0_0_25px_rgba(232,184,75,0.35)]"
                  >
                    <span>Read Full Guide</span>
                    <ArrowRight size={14} className="ml-1.5" />
                  </Button>
                  <button
                    type="button"
                    onClick={() => handleShare(featuredArticle)}
                    className="flex items-center gap-1.5 rounded-lg border border-gold/20 bg-card px-4 py-3 text-xs font-semibold text-gold-muted hover:border-gold hover:text-gold transition-colors"
                  >
                    <Share2 size={14} />
                    <span>{copiedSlug === featuredArticle.id ? "Link Copied!" : "Share"}</span>
                  </button>
                </div>
              </div>

              {/* Right Image Feature */}
              <div
                onClick={() => setSelectedArticle(featuredArticle)}
                className="lg:col-span-5 relative aspect-[16/10] overflow-hidden rounded-xl cursor-pointer border border-gold/30"
              >
                <Image
                  src={featuredArticle.image}
                  alt={featuredArticle.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-white/90">
                  <span className="font-display font-bold uppercase tracking-wide">Coach Dharun</span>
                  <span className="text-[11px] text-gold">{featuredArticle.views} Readers</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* ── Category Filter Tabs ─────────────────────────────────── */}
        <div className="mt-12 flex flex-wrap items-center gap-2">
          <div className="mr-3 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            <Filter size={13} className="text-gold" />
            <span>Topics:</span>
          </div>

          {categories.map((cat) => {
            const isActive = activeCategory === cat
            const count =
              cat === "All"
                ? articlesData.length
                : articlesData.filter((a) => a.category === cat).length

            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`relative rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                  isActive
                    ? "bg-gold text-background-alt shadow-[0_0_20px_rgba(232,184,75,0.4)] scale-105"
                    : "border border-gold/15 bg-card/60 text-muted-foreground hover:border-gold/40 hover:text-foreground"
                }`}
              >
                {cat}
                <span className={`ml-1.5 text-[10px] ${isActive ? "text-background-alt/80" : "text-gold-muted"}`}>
                  ({count})
                </span>
              </button>
            )
          })}
        </div>

        {/* ── Articles Grid ────────────────────────────────────────── */}
        {filteredArticles.length === 0 ? (
          <div className="mt-16 rounded-xl border border-gold/20 bg-card p-12 text-center">
            <BookOpen size={36} className="mx-auto text-gold-muted mb-3 opacity-60" />
            <p className="font-display text-xl font-bold uppercase text-foreground">
              No matching guides found
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Try searching with another keyword or resetting the topic filter.
            </p>
            <Button
              type="button"
              onClick={() => {
                setActiveCategory("All")
                setSearchQuery("")
              }}
              variant="outline"
              size="sm"
              className="mt-4 border-gold/30 text-gold"
            >
              Reset Filters
            </Button>
          </div>
        ) : (
          <motion.div
            layout
            className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredArticles.map((article, i) => (
                <motion.article
                  key={article.id}
                  layout
                  custom={i}
                  variants={cardVariants}
                  initial="hidden"
                  animate={isInView ? "visible" : "hidden"}
                  exit="exit"
                  className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-gold/20 bg-card transition-all duration-300 hover:border-gold hover:-translate-y-1.5 hover:shadow-[0_15px_35px_rgba(0,0,0,0.6),0_0_25px_rgba(232,184,75,0.18)]"
                >
                  <div>
                    {/* Card Thumbnail Image */}
                    <div
                      onClick={() => setSelectedArticle(article)}
                      className="relative aspect-[16/10] w-full overflow-hidden bg-background-alt cursor-pointer"
                    >
                      <Image
                        src={article.image}
                        alt={article.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />

                      {/* Category Badge */}
                      <div className="absolute top-3 left-3">
                        <span
                          className={`inline-flex items-center rounded-full border px-3 py-1 font-display text-[11px] font-bold uppercase tracking-wider backdrop-blur-md shadow-sm ${article.badgeColor}`}
                        >
                          {article.category}
                        </span>
                      </div>

                      {/* Read Time Tag */}
                      <div className="absolute top-3 right-3 rounded-full bg-black/70 px-2.5 py-1 font-sans text-[11px] font-medium text-foreground/90 backdrop-blur-md border border-white/10">
                        <span className="flex items-center gap-1">
                          <Clock size={11} className="text-gold" />
                          {article.readTime}
                        </span>
                      </div>
                    </div>

                    {/* Card Text Content */}
                    <div className="p-6 pb-2">
                      <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-gold-muted mb-2.5">
                        <span>{article.date}</span>
                        <span>{article.views} reads</span>
                      </div>

                      <h3
                        onClick={() => setSelectedArticle(article)}
                        className="font-display text-xl sm:text-2xl font-black uppercase leading-tight text-foreground cursor-pointer transition-colors group-hover:text-gold line-clamp-2"
                      >
                        {article.title}
                      </h3>

                      <p className="mt-3 font-sans text-xs sm:text-sm leading-relaxed text-muted-foreground line-clamp-3">
                        {article.excerpt}
                      </p>
                    </div>
                  </div>

                  {/* Card Bottom Strip */}
                  <div className="p-6 pt-4 border-t border-gold/10 flex items-center justify-between mt-4 bg-background-alt/40">
                    <div className="flex items-center gap-2.5">
                      <div className="relative size-7 overflow-hidden rounded-full border border-gold/40">
                        <Image
                          src="/images/about/story.png"
                          alt="Coach Dharun"
                          fill
                          className="object-cover object-top"
                        />
                      </div>
                      <span className="font-display text-xs font-bold uppercase text-foreground">
                        Coach Dharun
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedArticle(article)}
                      className="inline-flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-wider text-gold hover:text-gold-light transition-transform group-hover:translate-x-1"
                    >
                      <span>Read Guide</span>
                      <ArrowRight size={13} />
                    </button>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

      </div>

      {/* ── Full Editorial Quick-Read Modal ───────────────────────── */}
      <AnimatePresence>
        {selectedArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-xl overflow-y-auto"
            onClick={() => setSelectedArticle(null)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 20 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border-2 border-gold/40 bg-card p-6 sm:p-10 shadow-[0_0_60px_rgba(0,0,0,0.9)] space-y-8"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                aria-label="Close article modal"
                className="absolute top-5 right-5 z-20 flex size-9 items-center justify-center rounded-full bg-background-alt border border-gold/30 text-foreground hover:bg-gold hover:text-background-alt transition-colors shadow-md"
              >
                <X size={18} />
              </button>

              {/* Modal Top Metadata */}
              <div className="space-y-3 pr-10">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center rounded-full border px-3 py-1 font-display text-xs font-bold uppercase tracking-wider ${selectedArticle.badgeColor}`}
                  >
                    {selectedArticle.category}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    Published {selectedArticle.date} · {selectedArticle.readTime}
                  </span>
                </div>

                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black uppercase text-foreground leading-[0.98]">
                  {selectedArticle.title}
                </h2>

                <p className="font-sans text-sm sm:text-base text-gold-light leading-relaxed">
                  {selectedArticle.subtitle}
                </p>
              </div>

              {/* Key Takeaways Box */}
              <div className="rounded-xl border border-gold/30 bg-gold/5 p-5 sm:p-6 space-y-3">
                <p className="font-display text-xs font-bold uppercase tracking-wider text-gold flex items-center gap-1.5">
                  <Sparkles size={14} />
                  Key Takeaways &amp; Core Rules
                </p>
                <ul className="space-y-2">
                  {selectedArticle.keyTakeaways.map((takeaway, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-foreground/90 font-medium">
                      <CheckCircle2 size={16} className="text-gold shrink-0 mt-0.5" />
                      <span>{takeaway}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Detailed Article Body Sections */}
              <div className="space-y-6 text-foreground/90 font-sans text-sm sm:text-base leading-relaxed">
                {selectedArticle.contentSections.map((sec, idx) => (
                  <div key={idx} className="space-y-3">
                    <h3 className="font-display text-xl sm:text-2xl font-bold uppercase text-foreground">
                      {sec.heading}
                    </h3>
                    {sec.paragraphs.map((p, pIdx) => (
                      <p key={pIdx} className="text-muted-foreground leading-relaxed">
                        {p}
                      </p>
                    ))}
                    {sec.bullets && (
                      <div className="rounded-lg border border-gold/15 bg-background-alt p-4 space-y-1.5 my-2">
                        {sec.bullets.map((b, bIdx) => (
                          <div key={bIdx} className="flex items-start gap-2 text-xs sm:text-sm font-mono text-gold-light">
                            <span className="text-gold">✦</span>
                            <span>{b}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Coach Dharun Signed Note */}
              <div className="rounded-xl border border-gold/20 bg-background-alt p-5 flex items-start gap-4">
                <div className="relative size-12 shrink-0 overflow-hidden rounded-full border-2 border-gold">
                  <Image
                    src="/images/about/story.png"
                    alt="Coach Dharun"
                    fill
                    className="object-cover object-top"
                  />
                </div>
                <div>
                  <p className="font-display text-sm font-bold uppercase text-gold">
                    Coach Dharun&apos;s Training Note
                  </p>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                    &ldquo;{selectedArticle.authorNote}&rdquo;
                  </p>
                  <p className="eyebrow text-[10px] text-gold-muted mt-2">
                    Dharneshvar Vetrivelan · The Golden Boy of Trichy
                  </p>
                </div>
              </div>

              {/* Modal Footer Actions */}
              <div className="pt-4 border-t border-gold/15 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => handleShare(selectedArticle)}
                  className="flex items-center gap-2 rounded-lg border border-gold/25 bg-card px-4 py-2.5 text-xs font-bold uppercase text-gold hover:bg-gold hover:text-background-alt transition-colors"
                >
                  <Share2 size={14} />
                  <span>{copiedSlug === selectedArticle.id ? "Link Copied to Clipboard!" : "Share Article"}</span>
                </button>

                <Button
                  asChild
                  className="bg-gold font-display font-bold uppercase tracking-wider text-xs text-background-alt hover:bg-gold-light"
                >
                  <a href="#newsletter" onClick={() => setSelectedArticle(null)}>
                    Join Sunday Newsletter
                    <ArrowRight size={13} className="ml-1.5" />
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
