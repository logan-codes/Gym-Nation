"use client"

import { useRef, useState } from "react"
import { motion, useInView } from "framer-motion"
import { MapPin, Phone, Mail, Send } from "lucide-react"
import { YoutubeIcon, InstagramIcon } from "@/components/ui/social-icons"
import { SectionHeader } from "@/components/ui/section-header"
import { Button } from "@/components/ui/button"

// TODO: Update address, phone, email, social handles — see docs/CONTENT.md
const contactDetails = [
  {
    icon: MapPin,
    label: "Location",
    value: "123 Fitness Boulevard, New Delhi, 110001",
    href: "https://maps.google.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 12345 67890",
    href: "tel:+911234567890",
  },
  {
    icon: Mail,
    label: "Email",
    value: "hello@gymnation.in",
    href: "mailto:hello@gymnation.in",
  },
]

const hours = [
  { days: "Mon – Fri", time: "5:00 AM – 10:00 PM" },
  { days: "Saturday", time: "6:00 AM – 8:00 PM" },
  { days: "Sunday", time: "7:00 AM – 3:00 PM" },
]

export function ContactSection() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-10%" })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    // TODO: Wire to real form handler (Formspree / server action)
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 1200)
  }

  return (
    <section
      id="contact"
      ref={ref}
      className="section-pad bg-background-alt"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          {/* Left — form */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.85, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <SectionHeader
              eyebrow="Get In Touch"
              title="Start Your Transformation"
              subtitle="Fill in the form and we'll be in touch within 24 hours to discuss which programme is right for you."
              id="contact-heading"
            />

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-10 rounded-sm border border-gold/30 bg-card p-8 text-center"
              >
                <p className="font-display text-2xl font-light text-gold-gradient">
                  Message Sent ✦
                </p>
                <p className="mt-3 font-sans text-sm text-muted-foreground">
                  We&apos;ll be in touch within 24 hours.
                </p>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="mt-10 flex flex-col gap-5"
                noValidate
                aria-label="Contact form"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="name"
                      className="eyebrow text-muted-foreground"
                    >
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Your full name"
                      className="rounded-sm border border-gold/15 bg-card px-4 py-3 font-sans text-sm text-foreground placeholder:text-muted-foreground/50 transition-colors focus:border-gold/40 focus:outline-none focus:ring-1 focus:ring-gold/30"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="email"
                      className="eyebrow text-muted-foreground"
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="your@email.com"
                      className="rounded-sm border border-gold/15 bg-card px-4 py-3 font-sans text-sm text-foreground placeholder:text-muted-foreground/50 transition-colors focus:border-gold/40 focus:outline-none focus:ring-1 focus:ring-gold/30"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="program"
                    className="eyebrow text-muted-foreground"
                  >
                    Program of Interest
                  </label>
                  <select
                    id="program"
                    name="program"
                    className="rounded-sm border border-gold/15 bg-card px-4 py-3 font-sans text-sm text-foreground transition-colors focus:border-gold/40 focus:outline-none focus:ring-1 focus:ring-gold/30"
                  >
                    <option value="">Select a program…</option>
                    <option>Strength &amp; Conditioning</option>
                    <option>Body Recomposition</option>
                    <option>Online Coaching</option>
                    <option>Group Classes</option>
                    <option>Competition Prep</option>
                    <option>Nutrition Consulting</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="message"
                    className="eyebrow text-muted-foreground"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder="Tell us about your goals…"
                    className="resize-none rounded-sm border border-gold/15 bg-card px-4 py-3 font-sans text-sm text-foreground placeholder:text-muted-foreground/50 transition-colors focus:border-gold/40 focus:outline-none focus:ring-1 focus:ring-gold/30"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={loading}
                  className="group w-full bg-gold font-sans font-semibold text-background-alt hover:bg-gold-light disabled:opacity-70"
                >
                  {loading ? (
                    "Sending…"
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      Send Message
                      <Send
                        size={15}
                        className="transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  )}
                </Button>
              </form>
            )}
          </motion.div>

          {/* Right — info + hours + socials */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.85, ease: [0.25, 0.1, 0.25, 1], delay: 0.1 }}
            className="flex flex-col gap-10"
          >
            {/* Contact details */}
            <div>
              <p className="eyebrow mb-5 text-foreground/70">Contact Details</p>
              <ul className="flex flex-col gap-4" role="list">
                {contactDetails.map(({ icon: Icon, label, value, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                      aria-label={`${label}: ${value}`}
                      className="group flex items-start gap-4 rounded-sm border border-gold/10 bg-card p-4 transition-all duration-200 gold-glow-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                    >
                      <Icon
                        size={16}
                        className="mt-0.5 shrink-0 text-gold-muted"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="eyebrow text-muted-foreground/70">
                          {label}
                        </p>
                        <p className="mt-0.5 font-sans text-sm text-foreground/90">
                          {value}
                        </p>
                      </div>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Hours */}
            <div>
              <p className="eyebrow mb-4 text-foreground/70">Opening Hours</p>
              <ul className="flex flex-col gap-2" role="list">
                {hours.map(({ days, time }) => (
                  <li
                    key={days}
                    className="flex items-center justify-between border-b border-gold/10 py-2.5"
                  >
                    <span className="font-sans text-sm text-foreground/80">
                      {days}
                    </span>
                    <span className="font-sans text-sm text-gold-muted">
                      {time}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social links */}
            <div>
              <p className="eyebrow mb-4 text-foreground/70">Follow Along</p>
              <div className="flex gap-3">
                {[
                  {
                    icon: YoutubeIcon,
                    label: "YouTube",
                    href: "https://youtube.com/@gymnation",
                    sub: "2M+ views",
                  },
                  {
                    icon: InstagramIcon,
                    label: "Instagram",
                    href: "https://instagram.com/gymnation",
                    sub: "320K followers",
                  },
                ].map(({ icon: Icon, label, href, sub }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${label} — ${sub}`}
                    className="group flex flex-1 flex-col items-center gap-2 rounded-sm border border-gold/15 bg-card p-4 text-center transition-all duration-200 gold-glow-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    <Icon
                      className="h-5 w-5 text-gold-muted transition-colors group-hover:text-gold"
                      aria-hidden="true"
                    />
                    <p className="font-sans text-xs font-medium text-foreground">
                      {label}
                    </p>
                    <p className="eyebrow text-muted-foreground/70">{sub}</p>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
