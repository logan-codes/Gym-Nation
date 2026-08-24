"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, MapPin, Phone } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

const navLinks = [
  { label: "About", href: "/#about" },
  { label: "Programs", href: "/#programs" },
  { label: "Membership", href: "/#programs" },
  { label: "Calculators", href: "/#calculators" },
  { label: "Testimonials", href: "/#testimonials" },
  { label: "Contact", href: "/#contact" },
]

export function Navbar() {
  const [scrolled, setScrolled] = React.useState(false)
  const [menuOpen, setMenuOpen] = React.useState(false)

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48)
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
      {/* Top info bar — branch locations & phone (desktop only) */}
      <div className="hidden lg:block bg-background-alt/95 border-b border-gold/10 py-2 text-xs font-medium tracking-wide text-muted-foreground fixed top-0 left-0 right-0 z-50">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
          <div className="flex gap-6">
            <a
              href="https://www.google.com/maps/place/GYM+NATION+TRICHY/@10.7625443,78.6808598,16.82z"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-gold transition-colors"
            >
              <MapPin size={12} className="text-gold" aria-hidden="true" />
              KK Nagar Branch
            </a>
            <a
              href="https://maps.app.goo.gl/3AmBsAZuPhnzCVQm9"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-gold transition-colors"
            >
              <MapPin size={12} className="text-gold" aria-hidden="true" />
              Puthur Branch
            </a>
          </div>
          <div className="flex items-center gap-1.5">
            <Phone size={12} className="text-gold" aria-hidden="true" />
            <span className="text-foreground/70">Keep in touch:</span>
            <a href="tel:+917338775274" className="hover:text-gold transition-colors ml-1">+91 733 877 5274</a>
            <span className="mx-1 text-foreground/30">/</span>
            <a href="tel:+919597762773" className="hover:text-gold transition-colors">+91 95977 62773</a>
          </div>
        </div>
      </div>

      <header
        className={cn(
          "fixed left-0 right-0 z-40 transition-all duration-500",
          scrolled ? "glass py-2.5 shadow-2xl top-0" : "bg-transparent py-4 lg:top-[36px] top-0",
        )}
        role="banner"
      >
        <nav
          className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10"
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
                width={48}
                height={48}
                priority
                unoptimized
                className="h-11 w-auto object-contain drop-shadow-[0_2px_10px_rgba(212,175,55,0.35)] transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <span className="font-display text-2xl font-black tracking-wider text-gold-gradient">
              THE GYM NATION
            </span>
          </Link>

          {/* Desktop nav */}
          <ul className="hidden items-center gap-7 lg:flex" role="list">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="eyebrow text-foreground/75 transition-colors duration-200 hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* CTA + hamburger */}
          <div className="flex items-center gap-4">
            <Button
              asChild
              className="hidden bg-gold text-background-alt font-display font-black uppercase tracking-widest text-sm hover:bg-gold-light lg:inline-flex shadow-[0_0_20px_rgba(232,184,75,0.3)]"
            >
              <Link href="/book">Book Session</Link>
            </Button>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="flex size-10 items-center justify-center rounded-md text-foreground transition-colors hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold lg:hidden"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu */}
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
            className="fixed inset-y-0 right-0 z-40 w-80 glass border-l border-gold/15 flex flex-col pt-8 pb-10 px-8"
          >
            <div className="flex items-center justify-between border-b border-gold/15 pb-6">
              <div className="flex items-center gap-2.5">
                <Image
                  src="/images/logo.png"
                  alt="Gym Nation Crown Logo"
                  width={36}
                  height={36}
                  unoptimized
                  className="h-8 w-auto object-contain"
                />
                <span className="font-display text-lg font-600 text-gold-gradient">
                  THE GYM NATION
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="flex size-9 items-center justify-center rounded-md text-foreground transition-colors hover:text-gold"
              >
                <X size={20} />
              </button>
            </div>

            <ul className="mt-8 flex flex-col gap-6" role="list">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="font-display text-3xl font-black uppercase text-foreground/80 transition-colors hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    {link.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="mt-auto flex flex-col gap-3">
              <Button
                asChild
                className="w-full bg-gold text-background-alt font-semibold hover:bg-gold-light"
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
            className="fixed inset-0 z-30 bg-background/60 backdrop-blur-sm lg:hidden"
          />
        )}
      </AnimatePresence>
    </>
  )
}
