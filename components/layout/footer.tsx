import Link from "next/link"
import { ArrowRight, BookOpen } from "lucide-react"
import { InstagramIcon } from "@/components/ui/social-icons"

const navLinks = [
  { label: "Story & Bio", href: "/#about" },
  { label: "Latest Articles", href: "/#articles" },
  { label: "Case Studies", href: "/#results" },
  { label: "Instagram Reels", href: "/#instagram" },
  { label: "Sunday Dispatch", href: "/#newsletter" },
  { label: "Media & Enquiries", href: "/#contact" },
]

const recentArticles = [
  {
    title: "The Science of Progressive Overload",
    category: "Workouts",
    readTime: "7 min",
  },
  {
    title: "How Ameer Khan Lost 13kg in 90 Days",
    category: "Case Study",
  },
  {
    title: "Complete TDEE & Calorie Guide",
    category: "Nutrition",
  },
  {
    title: "The Christmas Tree Back Workout",
    category: "Workouts",
  },
  {
    title: "5 Biomechanical Mistakes to Fix",
    category: "Tips",
  },
]

export function Footer() {
  return (
    <footer
      className="border-t border-gold/15 bg-background-alt"
      aria-label="Site footer"
    >
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        {/* Top grid */}
        <div className="grid gap-12 lg:grid-cols-12">
          
          {/* Brand Column (4 cols) */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <Link
              href="/"
              aria-label="Coach Dharun home"
              className="flex flex-col group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <div className="flex items-center gap-2">
                <span className="font-display text-3xl font-black uppercase tracking-wider text-foreground">
                  DHARUN
                </span>
                <span className="size-2 rounded-full bg-gold shadow-[0_0_8px_#E8B84B]" />
              </div>
              <span className="font-sans text-[11px] font-semibold uppercase tracking-widest text-gold-muted mt-0.5">
                The Golden Boy of Trichy
              </span>
            </Link>
            
            <p className="font-sans text-sm leading-relaxed text-muted-foreground max-w-sm">
              Evidence-based fitness articles, transformation case studies, and nutrition blueprints by Dharneshvar Vetrivelan — Tamil Nadu&apos;s leading transformation coach.
            </p>

            {/* Social link */}
            <div className="pt-2">
              <a
                href="https://www.instagram.com/powerhouse_of_coachdharun/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Coach Dharun on Instagram"
                className="group inline-flex items-center gap-2.5 rounded-full border border-gold/30 bg-gold/10 px-4 py-2 text-gold transition-all duration-200 hover:bg-gold hover:text-background-alt"
              >
                <InstagramIcon className="size-4" />
                <span className="text-xs font-bold uppercase tracking-wider">
                  @powerhouse_of_coachdharun
                </span>
              </a>
            </div>
          </div>

          {/* Nav Column (3 cols) */}
          <nav className="lg:col-span-3" aria-label="Footer navigation">
            <p className="eyebrow mb-4 text-gold">Navigation</p>
            <ul className="flex flex-col gap-2.5" role="list">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-xs sm:text-sm text-muted-foreground transition-colors duration-200 hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Recent Articles Column (5 cols) */}
          <div className="lg:col-span-5">
            <div className="flex items-center justify-between mb-4">
              <p className="eyebrow text-gold">Featured Articles</p>
              <Link href="/#articles" className="text-xs text-gold-muted hover:text-gold flex items-center gap-1">
                View all <ArrowRight size={12} />
              </Link>
            </div>
            <ul className="flex flex-col gap-3" role="list">
              {recentArticles.map((article) => (
                <li key={article.title}>
                  <Link
                    href="/#articles"
                    className="group flex items-center justify-between rounded-lg border border-gold/10 bg-card/40 p-3 transition-all hover:border-gold/30 hover:bg-card"
                  >
                    <div className="flex items-center gap-2.5">
                      <BookOpen size={14} className="text-gold-muted group-hover:text-gold shrink-0" />
                      <span className="font-sans text-xs text-foreground/90 group-hover:text-gold transition-colors font-medium">
                        {article.title}
                      </span>
                    </div>
                    <span className="rounded bg-gold/10 px-2 py-0.5 text-[10px] font-semibold text-gold-muted uppercase shrink-0">
                      {article.category}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-gold/10 pt-8 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Coach Dharun. The Golden Boy of Trichy. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Science over dogma. Results over promises.
          </p>
        </div>
      </div>
    </footer>
  )
}
