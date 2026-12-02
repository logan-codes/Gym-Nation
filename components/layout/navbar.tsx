"use client"

import * as React from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

const navLinks = [
  { label: "Story", href: "/#about" },
  { label: "Articles", href: "/#articles" },
  { label: "Case Studies", href: "/#results" },
  { label: "Instagram", href: "/#instagram" },
  { label: "Sunday Dispatch", href: "/#newsletter" },
  { label: "Connect", href: "/#contact" },
]

export function Navbar() {
  const [scrolled, setScrolled] = React.useState(false)
  const [menuOpen, setMenuOpen] = React.useState(false)

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-background-alt/95 backdrop-blur-xl shadow-2xl border-b border-gold/20"
            : "bg-background-alt/80 backdrop-blur-md border-b border-gold/10"
        )}
        role="banner"
      >
        {/* ── Main Navigation Bar ────────────────────────────────────── */}
        <nav
          className={cn(
            "mx-auto flex w-full max-w-7xl items-center justify-between px-6 lg:px-10 transition-all duration-300",
            scrolled ? "py-3" : "py-4"
          )}
          aria-label="Main navigation"
        >
          {/* Brand Mark */}
          <Link
            href="/"
            className="group flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            aria-label="Coach Dharun — The Golden Boy of Trichy"
          >
            <span className="font-display text-2xl font-black tracking-widest text-gold-gradient uppercase">
              Dharun
            </span>
            <span className="hidden sm:inline-block h-4 w-px bg-gold/30" aria-hidden="true" />
            <span className="hidden sm:inline-block font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              The Golden Boy of Trichy
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <ul className="hidden items-center gap-6 xl:gap-8 lg:flex" role="list">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="font-display text-xs font-bold uppercase tracking-wider text-foreground/80 transition-colors duration-200 hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Button
              asChild
              className="hidden sm:inline-flex bg-gold text-background-alt font-display font-bold uppercase tracking-wider text-xs px-5 py-2 hover:bg-gold-light transition-all shadow-[0_0_20px_rgba(232,184,75,0.25)] hover:scale-105"
            >
              <Link href="/#newsletter" className="flex items-center gap-1.5">
                Subscribe Free
                <ArrowRight size={13} />
              </Link>
            </Button>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="flex size-10 items-center justify-center rounded-md text-foreground transition-colors hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold lg:hidden border border-gold/20 bg-card/60"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </header>

      {/* ── Mobile Slide-Out Drawer ─────────────────────────────────── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed inset-y-0 right-0 z-50 w-80 bg-background-alt/98 border-l border-gold/20 backdrop-blur-2xl flex flex-col pt-6 pb-8 px-6 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-gold/15 pb-5">
              <div className="flex flex-col">
                <span className="font-display text-xl font-black tracking-widest text-gold-gradient uppercase">
                  Dharun
                </span>
                <span className="font-sans text-[9px] font-semibold uppercase tracking-[0.2em] text-muted-foreground mt-0.5">
                  The Golden Boy of Trichy
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="flex size-8 items-center justify-center rounded-full bg-card text-foreground transition-colors hover:text-gold border border-white/10"
              >
                <X size={18} />
              </button>
            </div>

            {/* Mobile Nav Links */}
            <ul className="mt-6 flex flex-col gap-4" role="list">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="font-display text-2xl font-black uppercase text-foreground/85 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </motion.li>
              ))}
            </ul>

            {/* Mobile Subscribe CTA */}
            <div className="mt-auto pt-6 border-t border-gold/15">
              <Button
                asChild
                className="w-full bg-gold text-background-alt font-display font-bold uppercase tracking-wider hover:bg-gold-light"
              >
                <Link href="/#newsletter" onClick={() => setMenuOpen(false)}>
                  Subscribe Free
                </Link>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile menu backdrop */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
          />
        )}
      </AnimatePresence>
    </>
  )
}
