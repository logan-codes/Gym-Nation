"use client"

import { useRef, useState } from "react"
import { motion, useInView } from "framer-motion"
import { Mail, Phone, Send, MessageSquare, ExternalLink, Sparkles, CheckCircle2, ShieldCheck } from "lucide-react"
import { InstagramIcon } from "@/components/ui/social-icons"
import { SectionHeader } from "@/components/ui/section-header"
import { Button } from "@/components/ui/button"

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
    }, 800)
  }

  return (
    <section
      id="contact"
      ref={ref}
      className="section-pad bg-background"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          
          {/* Left Column — Form */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.85, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <SectionHeader
              eyebrow="Media &amp; Enquiries"
              title="Get in Touch"
              subtitle="For collaboration requests, brand partnerships, media enquiries, or general fitness questions — reach Coach Dharun directly."
              id="contact-heading"
            />

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-10 rounded-xl border border-gold/30 bg-card p-8 text-center"
              >
                <div className="mx-auto mb-3 flex size-12 items-center justify-center rounded-full bg-gold/20 text-gold">
                  <CheckCircle2 size={24} />
                </div>
                <p className="font-display text-2xl font-bold uppercase text-foreground">
                  Message Delivered
                </p>
                <p className="mt-2 font-sans text-sm text-muted-foreground max-w-md mx-auto">
                  Thank you for reaching out. Coach Dharun reviews incoming requests and will get back to you within 24–48 hours.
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
                      className="eyebrow text-muted-foreground text-xs"
                    >
                      Your Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="e.g. Rahul Sharma"
                      className="rounded-lg border border-gold/15 bg-card px-4 py-3 font-sans text-sm text-foreground placeholder:text-muted-foreground/50 transition-colors focus:border-gold/40 focus:outline-none focus:ring-1 focus:ring-gold/30"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="email"
                      className="eyebrow text-muted-foreground text-xs"
                    >
                      Email or Phone
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="text"
                      required
                      placeholder="name@example.com / +91..."
                      className="rounded-lg border border-gold/15 bg-card px-4 py-3 font-sans text-sm text-foreground placeholder:text-muted-foreground/50 transition-colors focus:border-gold/40 focus:outline-none focus:ring-1 focus:ring-gold/30"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="type"
                    className="eyebrow text-muted-foreground text-xs"
                  >
                    Inquiry Type
                  </label>
                  <select
                    id="type"
                    name="type"
                    className="rounded-lg border border-gold/15 bg-card px-4 py-3 font-sans text-sm text-foreground transition-colors focus:border-gold/40 focus:outline-none focus:ring-1 focus:ring-gold/30"
                  >
                    <option value="">Select an inquiry type…</option>
                    <option>General Question</option>
                    <option>Brand Collaboration / Sponsorship</option>
                    <option>Media / Press / Podcast Interview</option>
                    <option>Transformation Coaching Query</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="message"
                    className="eyebrow text-muted-foreground text-xs"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder="Provide details about your question, collaboration proposal, or topic…"
                    className="resize-none rounded-lg border border-gold/15 bg-card px-4 py-3 font-sans text-sm text-foreground placeholder:text-muted-foreground/50 transition-colors focus:border-gold/40 focus:outline-none focus:ring-1 focus:ring-gold/30"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={loading}
                  className="group w-full bg-gold font-display font-bold uppercase tracking-wider text-background-alt py-6 hover:bg-gold-light disabled:opacity-70 shadow-md"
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

          {/* Right Column — Direct Channels & Bio Card */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.85, ease: [0.25, 0.1, 0.25, 1], delay: 0.1 }}
            className="flex flex-col justify-between gap-8"
          >
            {/* Direct Connect Links */}
            <div>
              <p className="eyebrow mb-4 text-foreground/70">Direct Channels</p>
              <div className="space-y-3.5">
                
                {/* Instagram Direct */}
                <a
                  href="https://www.instagram.com/powerhouse_of_coachdharun/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-4 rounded-xl border border-gold/20 bg-card p-4 transition-all duration-200 hover:border-gold hover:bg-gold/5"
                >
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-gold/10 text-gold border border-gold/30">
                    <InstagramIcon className="size-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <p className="font-display text-sm font-bold uppercase text-foreground group-hover:text-gold transition-colors">
                        Instagram DM
                      </p>
                      <ExternalLink size={13} className="text-gold-muted opacity-70 group-hover:opacity-100" />
                    </div>
                    <p className="text-xs text-gold-muted mt-0.5">@powerhouse_of_coachdharun</p>
                    <p className="text-[11px] text-muted-foreground mt-1">
                      Fastest response for fitness questions &amp; video reactions.
                    </p>
                  </div>
                </a>

                {/* WhatsApp Direct */}
                <a
                  href="https://wa.me/917338775274?text=Hi%20Coach%20Dharun,%20I%20have%20an%20enquiry!"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-4 rounded-xl border border-[#25D366]/20 bg-card p-4 transition-all duration-200 hover:border-[#25D366] hover:bg-[#25D366]/5"
                >
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-[#25D366]/10 text-[#25D366] border border-[#25D366]/30">
                    <MessageSquare size={20} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <p className="font-display text-sm font-bold uppercase text-foreground group-hover:text-[#25D366] transition-colors">
                        WhatsApp Line
                      </p>
                      <ExternalLink size={13} className="text-muted-foreground opacity-70 group-hover:opacity-100" />
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5">+91 733 877 5274</p>
                    <p className="text-[11px] text-muted-foreground mt-1">
                      Direct WhatsApp access for urgent coaching and media enquiries.
                    </p>
                  </div>
                </a>

                {/* Email Direct */}
                <a
                  href="mailto:gymnationtrichy@gmail.com"
                  className="group flex items-start gap-4 rounded-xl border border-gold/20 bg-card p-4 transition-all duration-200 hover:border-gold hover:bg-gold/5"
                >
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-gold/10 text-gold border border-gold/30">
                    <Mail size={20} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <p className="font-display text-sm font-bold uppercase text-foreground group-hover:text-gold transition-colors">
                        Official Email
                      </p>
                      <ExternalLink size={13} className="text-gold-muted opacity-70 group-hover:opacity-100" />
                    </div>
                    <p className="text-xs text-gold-muted mt-0.5">gymnationtrichy@gmail.com</p>
                    <p className="text-[11px] text-muted-foreground mt-1">
                      For formal sponsorship decks, speaking invitations, and contracts.
                    </p>
                  </div>
                </a>

              </div>
            </div>

            {/* Brand / Response Badge */}
            <div className="rounded-xl border border-gold/15 bg-card/60 p-5 backdrop-blur-sm space-y-3">
              <div className="flex items-center gap-2">
                <ShieldCheck size={16} className="text-gold" />
                <p className="font-display text-xs font-bold uppercase text-foreground">
                  Media &amp; Collaboration Guidelines
                </p>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Coach Dharun works with select fitness, nutrition, and sportswear brands aligned with evidence-based training ethics. Please include your campaign scope and timeline in your initial message.
              </p>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  )
}
