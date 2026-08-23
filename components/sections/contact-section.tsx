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
    label: "Gym Location (Puthur, Trichy)",
    value: "No.30,31, Aruna Nagar, Puthur, Bharthi Nagar, Tiruchirappalli, Tamil Nadu 620017",
    href: "https://maps.app.goo.gl/vXKgtUA9tL3Q4irz8",
  },
  {
    icon: Phone,
    label: "Direct Line / WhatsApp",
    value: "+91 94431 00000 (Coach Desk)",
    href: "https://wa.me/919443100000?text=Hi%20Coach%20Dharun%2C%20I%20would%20like%20to%20know%20more%20about%20Gym%20Nation%20programs",
  },
  {
    icon: Mail,
    label: "Email",
    value: "coachdharun@gymnation.in",
    href: "mailto:coachdharun@gymnation.in",
  },
]

const hours = [
  { days: "Mon – Sat (Morning)", time: "5:30 AM – 11:30 AM" },
  { days: "Mon – Sat (Evening)", time: "4:30 PM – 9:30 PM" },
  { days: "Sunday", time: "6:00 AM – 12:00 PM" },
]

export function ContactSection() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-10%" })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 1000)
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
              subtitle="Located in Puthur, Tiruchirappalli. Send us a message or book your consultation directly."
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
                  Coach Dharun and the Gym Nation team will be in touch with you shortly.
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
                      htmlFor="phone"
                      className="eyebrow text-muted-foreground"
                    >
                      Phone Number
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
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
                    <option>In-Gym Personal Training (Puthur, Trichy)</option>
                    <option>Online Coaching &amp; Custom Workout Plan</option>
                    <option>Fat Loss &amp; Body Recomposition</option>
                    <option>Strength &amp; Muscle Hypertrophy</option>
                    <option>Custom Diet &amp; Macro Plan</option>
                    <option>Competition Prep &amp; Posing</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="message"
                    className="eyebrow text-muted-foreground"
                  >
                    Message / Fitness Goals
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder="Tell Coach Dharun about your target goals, workout experience, and questions…"
                    className="resize-none rounded-sm border border-gold/15 bg-card px-4 py-3 font-sans text-sm text-foreground placeholder:text-muted-foreground/50 transition-colors focus:border-gold/40 focus:outline-none focus:ring-1 focus:ring-gold/30"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={loading}
                  className="group w-full bg-gold font-sans font-semibold text-background-alt hover:bg-gold-light disabled:opacity-70"
                >
                  {loading ? (
                    "Submitting…"
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      Send Enquiry to Coach Dharun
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
            className="flex flex-col gap-8"
          >
            {/* Contact details */}
            <div>
              <p className="eyebrow mb-4 text-foreground/70">Location &amp; Desk</p>
              <ul className="flex flex-col gap-3.5" role="list">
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
                        size={18}
                        className="mt-0.5 shrink-0 text-gold-muted group-hover:text-gold"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="eyebrow text-muted-foreground/70">
                          {label}
                        </p>
                        <p className="mt-0.5 font-sans text-sm text-foreground/90 leading-relaxed">
                          {value}
                        </p>
                      </div>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Google Maps banner */}
            <div className="rounded-sm border border-gold/20 bg-card p-5 relative overflow-hidden">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <span className="eyebrow text-gold">Trichy Gym Location</span>
                  <h4 className="font-display text-lg text-foreground mt-0.5">Aruna Nagar, Puthur</h4>
                  <p className="text-xs text-muted-foreground mt-1">Easily accessible in Bharthi Nagar, Puthur</p>
                </div>
                <a
                  href="https://maps.app.goo.gl/vXKgtUA9tL3Q4irz8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 rounded bg-gold px-4 py-2 text-xs font-semibold text-background-alt hover:bg-gold-light transition-colors"
                >
                  Get Directions ↗
                </a>
              </div>
            </div>

            {/* Hours */}
            <div>
              <p className="eyebrow mb-3 text-foreground/70">Training Hours</p>
              <ul className="flex flex-col gap-2" role="list">
                {hours.map(({ days, time }) => (
                  <li
                    key={days}
                    className="flex items-center justify-between border-b border-gold/10 py-2"
                  >
                    <span className="font-sans text-sm text-foreground/80">
                      {days}
                    </span>
                    <span className="font-sans text-sm text-gold-muted font-medium">
                      {time}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social links */}
            <div>
              <p className="eyebrow mb-3 text-foreground/70">Official Handles</p>
              <div className="flex gap-3">
                {[
                  {
                    icon: YoutubeIcon,
                    label: "YouTube",
                    href: "https://www.youtube.com/c/COACHDHARUN",
                    handle: "@COACHDHARUN",
                    sub: "Channel · Workouts",
                  },
                  {
                    icon: InstagramIcon,
                    label: "Instagram",
                    href: "https://www.instagram.com/gym_nation_trichy_puthur?utm_source=ig_web_button_share_sheet&igsi=ZDNlZDc0MzIxNw==",
                    handle: "@gym_nation_trichy_puthur",
                    sub: "Trichy Puthur Official",
                  },
                ].map(({ icon: Icon, label, href, handle, sub }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${label} — ${handle}`}
                    className="group flex flex-1 flex-col items-center gap-1.5 rounded-sm border border-gold/15 bg-card p-4 text-center transition-all duration-200 gold-glow-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    <Icon
                      className="h-5 w-5 text-gold-muted transition-colors group-hover:text-gold"
                      aria-hidden="true"
                    />
                    <p className="font-sans text-xs font-semibold text-foreground">
                      {label}
                    </p>
                    <p className="text-[11px] text-gold-muted line-clamp-1">{handle}</p>
                    <p className="eyebrow text-[10px] text-muted-foreground/70">{sub}</p>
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
