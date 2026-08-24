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
    label: "KK Nagar Branch",
    value: "No. 10, Udayam Complex, KK Nagar Main Rd, Sundar Nagar, Tiruchirappalli, Tamil Nadu 620021",
    href: "https://www.google.com/maps/place/GYM+NATION+TRICHY/@10.7625443,78.6808598,16.82z",
  },
  {
    icon: MapPin,
    label: "Puthur Branch",
    value: "No.30, 31, Aruna Nagar, Puthur, Bharthi Nagar, Tiruchirappalli, Tamil Nadu 620017",
    href: "https://maps.app.goo.gl/3AmBsAZuPhnzCVQm9",
  },
  {
    icon: Phone,
    label: "Call / WhatsApp",
    value: "+91 733 877 5274 · +91 95977 62773",
    href: "https://wa.me/917338775274?text=Hi%20GYM%20NATION%2C%20I%20would%20like%20to%20know%20more%20about%20your%20programs",
  },
  {
    icon: Mail,
    label: "Email",
    value: "gymnationtrichy@gmail.com",
    href: "mailto:gymnationtrichy@gmail.com",
  },
]

const hours = [
  { days: "Mon – Fri", time: "5:00 AM – 11:00 PM" },
  { days: "Saturday", time: "6:00 AM – 9:00 PM" },
  { days: "Sunday", time: "6:00 AM – 9:00 PM" },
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
              title="Join GYM NATION Today"
              subtitle="Two branches in Tiruchirappalli — KK Nagar &amp; Puthur. Walk in, call us, or send a message."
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
                    <option>Monthly Membership (&#8377;1,499)</option>
                    <option>3-Month Plan (&#8377;4,444)</option>
                    <option>6-Month Plan (&#8377;6,999)</option>
                    <option>Annual Plan (&#8377;9,999)</option>
                    <option>90-Day Body Transformation (&#8377;7,777)</option>
                    <option>Personal Training (&#8377;4,999)</option>
                    <option>General Enquiry</option>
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
                  <span className="eyebrow text-gold">KK Nagar Branch</span>
                  <h4 className="font-display text-lg text-foreground mt-0.5">KK Nagar Main Road</h4>
                  <p className="text-xs text-muted-foreground mt-1">Udayam Complex, Sundar Nagar, Trichy 620021</p>
                </div>
                <a
                  href="https://www.google.com/maps/place/GYM+NATION+TRICHY/@10.7625443,78.6808598,16.82z"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 rounded bg-gold px-4 py-2 text-xs font-semibold text-background-alt hover:bg-gold-light transition-colors"
                >
                  Get Directions ↗
                </a>
              </div>
              <div className="mt-4 pt-4 border-t border-gold/10 flex items-center justify-between gap-4">
                <div>
                  <span className="eyebrow text-gold">Puthur Branch</span>
                  <h4 className="font-display text-lg text-foreground mt-0.5">Aruna Nagar, Puthur</h4>
                  <p className="text-xs text-muted-foreground mt-1">Bharthi Nagar, Puthur, Trichy 620017</p>
                </div>
                <a
                  href="https://maps.app.goo.gl/3AmBsAZuPhnzCVQm9"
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
                    href: "https://www.instagram.com/gymnation_trichy/",
                    handle: "@gymnation_trichy",
                    sub: "GYM NATION Trichy Official",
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
