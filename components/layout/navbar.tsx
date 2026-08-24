"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, MapPin, Phone, ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

const navLinks = [
  { label: "About", href: "/#ourstory" },
  { label: "Programs", href: "/#programs" },
  { label: "Content", href: "/#content" },
  { label: "Calculators", href: "/#calculators" },
  { label: "Transformations", href: "/#gallery" },
  { label: "Testimonials", href: "/#testimonials" },
  { label: "Contact", href: "/#contact" },
]

export function Navbar() {
  const [scrolled, setScrolled] = React.useState(false)
  const [menuOpen, setMenuOpen] = React.useState(false)

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Close menu on escape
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
          "fixed top-0 left-0 right-0 z-50 flex flex-col transition-all duration-300",
          scrolled
            ? "bg-background-alt/95 backdrop-blur-xl shadow-2xl border-b border-gold/20"
            : "bg-background-alt/80 backdrop-blur-md border-b border-gold/10"
        )}
        role="banner"
      >
        {/* ── Top Info Bar (Location & Contact) ────────────────────────── */}
        <div className="hidden lg:block border-b border-gold/10 bg-black/40 py-1.5 text-xs text-muted-foreground">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
            {/* Branches */}
            <div className="flex items-center gap-6">
              <a
                href="https://www.google.com/maps/place/GYM+NATION+TRICHY/@10.7625443,78.6808598,16.82z"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-gold transition-colors"
              >
                <MapPin size={12} className="text-gold" aria-hidden="true" />
                <span>KK Nagar Branch (Biggest Gym)</span>
              </a>
              <a
                href="https://maps.app.goo.gl/3AmBsAZuPhnzCVQm9"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-gold transition-colors"
              >
                <MapPin size={12} className="text-gold" aria-hidden="true" />
                <span>Puthur Branch</span>
              </a>
            </div>

            {/* Direct Contact */}
            <div className="flex items-center gap-2">
              <Phone size={12} className="text-gold" aria-hidden="true" />
              <span className="text-foreground/70">Keep in touch:</span>
              <a href="tel:+917338775274" className="hover:text-gold transition-colors font-medium text-foreground/90">
                +91 733 877 5274
              </a>
              <span className="text-foreground/30">/</span>
              <a href="tel:+919597762773" className="hover:text-gold transition-colors font-medium text-foreground/90">
                +91 95977 62773
              </a>
            </div>
          </div>
        </div>

        {/* ── Main Navigation Bar ────────────────────────────────────── */}
        <nav
          className={cn(
            "mx-auto flex w-full max-w-7xl items-center justify-between px-6 lg:px-10 transition-all duration-300",
            scrolled ? "py-2.5" : "py-3.5"
          )}
          aria-label="Main navigation"
        >
          {/* Logo */}
          <Link
            href="/"
            className="group flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            aria-label="Gym Nation home"
          >
            <div className="relative flex items-center justify-center">
              <Image
                src="/images/logo.png"
                alt="Gym Nation Crown Logo"
                width={44}
                height={44}
                priority
                unoptimized
                className="h-10 w-auto object-contain drop-shadow-[0_2px_10px_rgba(212,175,55,0.35)] transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <span className="font-display text-2xl font-black tracking-wider text-gold-gradient">
              THE GYM NATION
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
              <Link href="/book" className="flex items-center gap-1.5">
                Book Session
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
              <div className="flex items-center gap-2.5">
                <Image
                  src="/images/logo.png"
                  alt="Gym Nation Crown Logo"
                  width={34}
                  height={34}
                  unoptimized
                  className="h-8 w-auto object-contain"
                />
                <span className="font-display text-lg font-bold text-gold-gradient">
                  THE GYM NATION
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

            {/* Mobile Branch Info */}
            <div className="mt-auto space-y-4 pt-6 border-t border-gold/15">
              <div className="space-y-2 text-xs text-muted-foreground">
                <div className="flex items-center gap-2">
                  <MapPin size={13} className="text-gold" />
                  <span>KK Nagar &amp; Puthur, Trichy</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone size={13} className="text-gold" />
                  <a href="tel:+917338775274" className="hover:text-gold">+91 733 877 5274</a>
                </div>
              </div>

              <Button
                asChild
                className="w-full bg-gold text-background-alt font-display font-bold uppercase tracking-wider hover:bg-gold-light"
              >
                <Link href="/book" onClick={() => setMenuOpen(false)}>
                  Book a Session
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
