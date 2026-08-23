"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Globe,
  MapPin,
  Calendar,
  Clock,
  User,
  Phone,
  Mail,
  Dumbbell,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  MessageSquare,
  FileDown,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const OFFLINE_LOCATION = "No.30,31, Aruna Nagar, Puthur, Bharthi Nagar, Tiruchirappalli, Tamil Nadu 620017"
const GYM_PHONE = "919443100000"

const services = [
  {
    id: "strength",
    title: "Strength & Muscle Hypertrophy",
    desc: "Progressive overload, compound movements, and peak physique periodization.",
  },
  {
    id: "recomp",
    title: "Body Recomposition & Fat Loss",
    desc: "Dual-phase fat stripping while preserving and building lean muscle mass.",
  },
  {
    id: "pt_trial",
    title: "1-on-1 Personal Training Session",
    desc: "Comprehensive fitness evaluation, mobility assessment & high-intensity coaching.",
  },
  {
    id: "diet",
    title: "Custom Diet & Macro Consultation",
    desc: "Personalized calorie, macro, and micronutrient protocol tailored to your lifestyle.",
  },
  {
    id: "comp_prep",
    title: "Competition Prep & Posing",
    desc: "Peak week planning, stage conditioning, and posing guidance for serious athletes.",
  },
]

const morningSlots = ["06:00 AM", "07:30 AM", "09:00 AM", "10:30 AM"]
const eveningSlots = ["05:00 PM", "06:30 PM", "08:00 PM"]

export function BookingForm() {
  const [mode, setMode] = React.useState<"offline" | "online">("offline")
  const [service, setService] = React.useState(services[0].id)
  const [coach, setCoach] = React.useState<"dharun" | "senior">("dharun")
  
  // Date default to tomorrow
  const getTomorrowStr = () => {
    const d = new Date()
    d.setDate(d.getDate() + 1)
    return d.toISOString().split("T")[0]
  }

  const [date, setDate] = React.useState(getTomorrowStr())
  const [timeSlot, setTimeSlot] = React.useState("06:30 PM")
  const [experience, setExperience] = React.useState("Intermediate")
  
  // Form fields
  const [name, setName] = React.useState("")
  const [phone, setPhone] = React.useState("")
  const [email, setEmail] = React.useState("")
  const [notes, setNotes] = React.useState("")

  const [isSubmitted, setIsSubmitted] = React.useState(false)
  const [bookingId, setBookingId] = React.useState("")

  const selectedServiceObj = services.find((s) => s.id === service) || services[0]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name || !phone) {
      alert("Please fill in your name and phone number.")
      return
    }
    const id = "GN-" + Math.floor(100000 + Math.random() * 900000)
    setBookingId(id)
    setIsSubmitted(true)
  }

  // Construct WhatsApp booking message
  const whatsappUrl = React.useMemo(() => {
    const coachLabel = coach === "dharun" ? "Coach Dharun" : "Senior Performance Trainer"
    const modeLabel = mode === "offline" ? "Offline (Gym Nation Trichy Puthur)" : "Online (Video Consultation)"
    const text = `*New Session Booking at Gym Nation*\n\n` +
      `*Booking ID:* ${bookingId || "PENDING"}\n` +
      `*Name:* ${name}\n` +
      `*Phone:* ${phone}\n` +
      `*Email:* ${email || "N/A"}\n` +
      `*Session Mode:* ${modeLabel}\n` +
      `*Service:* ${selectedServiceObj.title}\n` +
      `*Coach:* ${coachLabel}\n` +
      `*Date:* ${date}\n` +
      `*Slot:* ${timeSlot}\n` +
      `*Experience:* ${experience}\n` +
      (notes ? `*Notes:* ${notes}\n` : "") +
      `\nLooking forward to confirming my session with Coach Dharun!`

    return `https://wa.me/${GYM_PHONE}?text=${encodeURIComponent(text)}`
  }, [bookingId, name, phone, email, mode, selectedServiceObj, coach, date, timeSlot, experience, notes])

  // Generate .ics calendar invite
  const downloadCalendarFile = () => {
    const [hoursStr, minutesPart] = timeSlot.split(":")
    const [mins, period] = minutesPart.split(" ")
    let hours = parseInt(hoursStr, 10)
    if (period === "PM" && hours < 12) hours += 12
    if (period === "AM" && hours === 12) hours = 0

    const dateFormatted = date.replace(/-/g, "")
    const startHour = hours.toString().padStart(2, "0")
    const startMin = mins.padStart(2, "0")
    const endHour = (hours + 1).toString().padStart(2, "0")

    const icsContent = 
`BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Gym Nation Trichy//Session Booking//EN
BEGIN:VEVENT
SUMMARY:Gym Nation Session - ${selectedServiceObj.title}
DESCRIPTION:Session with ${coach === "dharun" ? "Coach Dharun" : "Senior Specialist"} (${mode === "offline" ? "At Gym Nation Puthur Trichy" : "Online Video Session"}). Booking ID: ${bookingId}
LOCATION:${mode === "offline" ? OFFLINE_LOCATION : "Online Video Call"}
DTSTART:${dateFormatted}T${startHour}${startMin}00
DTEND:${dateFormatted}T${endHour}${startMin}00
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR`

    const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" })
    const link = document.createElement("a")
    link.href = window.URL.createObjectURL(blob)
    link.setAttribute("download", `GymNation-Session-${bookingId}.ics`)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className="w-full">
      <AnimatePresence mode="wait">
        {!isSubmitted ? (
          <form onSubmit={handleSubmit} className="space-y-10">
            {/* Step 1: Session Mode */}
            <div>
              <label className="eyebrow text-gold mb-3 block">Step 1 · Choose Session Type</label>
              <div className="grid gap-4 sm:grid-cols-2">
                {/* Offline Option */}
                <button
                  type="button"
                  onClick={() => setMode("offline")}
                  className={`group relative flex flex-col items-start rounded-sm border p-5 text-left transition-all duration-300 ${
                    mode === "offline"
                      ? "border-gold bg-gold/10 shadow-[0_0_20px_rgba(212,175,55,0.2)]"
                      : "border-gold/15 bg-card hover:border-gold/40"
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <MapPin className="text-gold size-5" />
                      <span className="font-display text-xl font-light text-foreground">
                        In-Gym Offline Session
                      </span>
                    </div>
                    <span className="rounded bg-gold/20 px-2 py-0.5 font-mono text-[10px] text-gold uppercase tracking-wider">
                      Trichy Puthur
                    </span>
                  </div>
                  <p className="mt-3 font-sans text-xs leading-relaxed text-muted-foreground">
                    1-on-1 in-person workout at Gym Nation studio in Aruna Nagar, Puthur. Direct barbell &amp; biomechanics coaching.
                  </p>
                </button>

                {/* Online Option */}
                <button
                  type="button"
                  onClick={() => setMode("online")}
                  className={`group relative flex flex-col items-start rounded-sm border p-5 text-left transition-all duration-300 ${
                    mode === "online"
                      ? "border-gold bg-gold/10 shadow-[0_0_20px_rgba(212,175,55,0.2)]"
                      : "border-gold/15 bg-card hover:border-gold/40"
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <Globe className="text-gold-light size-5" />
                      <span className="font-display text-xl font-light text-foreground">
                        Online Video Coaching
                      </span>
                    </div>
                    <span className="rounded bg-blue-500/20 px-2 py-0.5 font-mono text-[10px] text-blue-400 uppercase tracking-wider">
                      Worldwide
                    </span>
                  </div>
                  <p className="mt-3 font-sans text-xs leading-relaxed text-muted-foreground">
                    Live 1-on-1 virtual video consultation, exercise technique evaluation, nutrition roadmap &amp; custom plan.
                  </p>
                </button>
              </div>
            </div>

            {/* Step 2: Service & Coach Selection */}
            <div className="grid gap-8 lg:grid-cols-2">
              <div>
                <label className="eyebrow text-gold mb-3 block">Step 2 · Select Program Objective</label>
                <div className="space-y-2.5">
                  {services.map((s) => (
                    <label
                      key={s.id}
                      className={`flex cursor-pointer items-start gap-3 rounded-sm border p-3.5 transition-all ${
                        service === s.id
                          ? "border-gold/60 bg-gold/5"
                          : "border-gold/15 bg-card hover:border-gold/30"
                      }`}
                    >
                      <input
                        type="radio"
                        name="service"
                        checked={service === s.id}
                        onChange={() => setService(s.id)}
                        className="mt-1 accent-gold"
                      />
                      <div>
                        <p className="font-sans text-sm font-medium text-foreground">{s.title}</p>
                        <p className="text-xs text-muted-foreground leading-relaxed mt-0.5">{s.desc}</p>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="eyebrow text-gold mb-3 block">Step 3 · Choose Coach</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setCoach("dharun")}
                      className={`rounded-sm border p-4 text-left transition-all ${
                        coach === "dharun"
                          ? "border-gold bg-gold/10 shadow-[0_0_15px_rgba(212,175,55,0.2)]"
                          : "border-gold/15 bg-card hover:border-gold/30"
                      }`}
                    >
                      <span className="eyebrow text-gold text-[10px]">Head Coach</span>
                      <p className="font-display text-lg font-light text-foreground mt-1">Coach Dharun</p>
                      <p className="text-[11px] text-muted-foreground">Founder &amp; Lead Coach</p>
                    </button>

                    <button
                      type="button"
                      onClick={() => setCoach("senior")}
                      className={`rounded-sm border p-4 text-left transition-all ${
                        coach === "senior"
                          ? "border-gold bg-gold/10 shadow-[0_0_15px_rgba(212,175,55,0.2)]"
                          : "border-gold/15 bg-card hover:border-gold/30"
                      }`}
                    >
                      <span className="eyebrow text-gold-muted text-[10px]">Specialist</span>
                      <p className="font-display text-lg font-light text-foreground mt-1">Senior Specialist</p>
                      <p className="text-[11px] text-muted-foreground">Gym Nation Certified</p>
                    </button>
                  </div>
                </div>

                {/* Experience Level */}
                <div>
                  <label className="eyebrow text-gold mb-2 block">Your Training Level</label>
                  <div className="grid grid-cols-3 gap-2">
                    {["Beginner", "Intermediate", "Advanced"].map((lvl) => (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => setExperience(lvl)}
                        className={`rounded-sm border py-2.5 text-center text-xs font-sans font-medium transition-all ${
                          experience === lvl
                            ? "border-gold bg-gold text-background-alt font-bold"
                            : "border-gold/15 bg-card text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {lvl}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Step 4: Date & Slot Selection */}
            <div>
              <label className="eyebrow text-gold mb-3 block">Step 4 · Pick Date &amp; Time Slot</label>
              <div className="grid gap-6 sm:grid-cols-12">
                <div className="sm:col-span-4 flex flex-col gap-1.5">
                  <label htmlFor="session-date" className="eyebrow text-muted-foreground text-xs">
                    Preferred Date
                  </label>
                  <input
                    id="session-date"
                    type="date"
                    min={getTomorrowStr()}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    required
                    className="rounded-sm border border-gold/20 bg-card px-4 py-3 font-mono text-sm text-foreground focus:border-gold focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-8">
                  <span className="eyebrow text-muted-foreground text-xs mb-2 block">
                    Available Time Slots
                  </span>
                  <div className="space-y-3">
                    <div>
                      <span className="text-[11px] text-gold-muted font-mono block mb-1.5">Morning Slots</span>
                      <div className="flex flex-wrap gap-2">
                        {morningSlots.map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setTimeSlot(slot)}
                            className={`rounded-sm border px-3.5 py-1.5 font-mono text-xs transition-all ${
                              timeSlot === slot
                                ? "border-gold bg-gold text-background-alt font-bold shadow-[0_0_10px_rgba(212,175,55,0.3)]"
                                : "border-gold/15 bg-card text-muted-foreground hover:border-gold/40"
                            }`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="text-[11px] text-gold-muted font-mono block mb-1.5">Evening Slots</span>
                      <div className="flex flex-wrap gap-2">
                        {eveningSlots.map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setTimeSlot(slot)}
                            className={`rounded-sm border px-3.5 py-1.5 font-mono text-xs transition-all ${
                              timeSlot === slot
                                ? "border-gold bg-gold text-background-alt font-bold shadow-[0_0_10px_rgba(212,175,55,0.3)]"
                                : "border-gold/15 bg-card text-muted-foreground hover:border-gold/40"
                            }`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 5: Member Contact Details */}
            <div>
              <label className="eyebrow text-gold mb-3 block">Step 5 · Your Details</label>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="client-name" className="eyebrow text-muted-foreground text-xs">
                    Full Name *
                  </label>
                  <input
                    id="client-name"
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="rounded-sm border border-gold/15 bg-card px-4 py-3 font-sans text-sm text-foreground placeholder:text-muted-foreground/40 focus:border-gold focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="client-phone" className="eyebrow text-muted-foreground text-xs">
                    WhatsApp Phone Number *
                  </label>
                  <input
                    id="client-phone"
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="rounded-sm border border-gold/15 bg-card px-4 py-3 font-sans text-sm text-foreground placeholder:text-muted-foreground/40 focus:border-gold focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="client-email" className="eyebrow text-muted-foreground text-xs">
                    Email Address
                  </label>
                  <input
                    id="client-email"
                    type="email"
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="rounded-sm border border-gold/15 bg-card px-4 py-3 font-sans text-sm text-foreground placeholder:text-muted-foreground/40 focus:border-gold focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="client-notes" className="eyebrow text-muted-foreground text-xs">
                    Goals / Existing Injuries (Optional)
                  </label>
                  <input
                    id="client-notes"
                    type="text"
                    placeholder="e.g. Lower back stiffness, targeting 5kg fat loss"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="rounded-sm border border-gold/15 bg-card px-4 py-3 font-sans text-sm text-foreground placeholder:text-muted-foreground/40 focus:border-gold focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <Button
                type="submit"
                size="lg"
                className="w-full bg-gold py-6 font-sans text-base font-semibold text-background-alt hover:bg-gold-light shadow-[0_0_25px_rgba(212,175,55,0.3)] transition-all duration-300"
              >
                Proceed to Confirm Session Details
                <ArrowRight size={18} className="ml-2" />
              </Button>
              <p className="mt-3 text-center text-xs text-muted-foreground">
                No upfront payment required. Instant WhatsApp confirmation available on the next step.
              </p>
            </div>
          </form>
        ) : (
          /* Confirmation Ticket Card */
          <motion.div
            key="confirmation-ticket"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-sm border border-gold/40 bg-card p-6 sm:p-10 relative overflow-hidden shadow-2xl"
          >
            <div
              className="pointer-events-none absolute top-0 right-0 size-80 rounded-full bg-gold/10 blur-3xl"
              aria-hidden="true"
            />

            <div className="flex items-center gap-3 border-b border-gold/15 pb-6">
              <CheckCircle2 className="size-8 text-emerald-400 shrink-0" />
              <div>
                <span className="eyebrow text-gold">Booking Request Registered</span>
                <h3 className="font-display text-2xl font-light text-foreground sm:text-3xl">
                  Session Ticket #{bookingId}
                </h3>
              </div>
            </div>

            {/* Ticket Details Grid */}
            <div className="mt-8 grid gap-4 rounded-sm border border-gold/15 bg-background-alt p-5 sm:grid-cols-2">
              <div>
                <p className="eyebrow text-muted-foreground text-[10px]">Client Name</p>
                <p className="font-sans text-sm font-semibold text-foreground mt-0.5">{name}</p>
              </div>
              <div>
                <p className="eyebrow text-muted-foreground text-[10px]">Contact</p>
                <p className="font-mono text-sm text-gold mt-0.5">{phone}</p>
              </div>
              <div>
                <p className="eyebrow text-muted-foreground text-[10px]">Session Format</p>
                <p className="font-sans text-sm text-foreground mt-0.5">
                  {mode === "offline" ? "In-Gym (Puthur, Trichy Studio)" : "Online Video Coaching"}
                </p>
              </div>
              <div>
                <p className="eyebrow text-muted-foreground text-[10px]">Coach</p>
                <p className="font-sans text-sm text-foreground mt-0.5">
                  {coach === "dharun" ? "Coach Dharun (Head Coach)" : "Senior Specialist"}
                </p>
              </div>
              <div>
                <p className="eyebrow text-muted-foreground text-[10px]">Selected Objective</p>
                <p className="font-sans text-sm text-gold-light mt-0.5">{selectedServiceObj.title}</p>
              </div>
              <div>
                <p className="eyebrow text-muted-foreground text-[10px]">Date &amp; Time Slot</p>
                <p className="font-mono text-sm text-foreground mt-0.5">{date} @ {timeSlot}</p>
              </div>
            </div>

            {mode === "offline" && (
              <div className="mt-5 rounded border border-gold/20 bg-gold/5 p-4 text-xs text-muted-foreground leading-relaxed">
                <span className="font-semibold text-gold block mb-1">📍 Gym Location:</span>
                {OFFLINE_LOCATION}
              </div>
            )}

            {/* Action CTAs */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-center gap-2 rounded-sm bg-emerald-600 px-6 py-4 font-sans text-sm font-semibold text-white hover:bg-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all"
              >
                <MessageSquare size={18} />
                Send Confirmation via WhatsApp
              </a>

              <button
                type="button"
                onClick={downloadCalendarFile}
                className="flex items-center justify-center gap-2 rounded-sm border border-gold/30 bg-background-alt px-5 py-4 font-sans text-sm font-medium text-foreground hover:bg-gold/10 transition-colors"
              >
                <FileDown size={18} className="text-gold" />
                Add to Calendar (.ics)
              </button>
            </div>

            <div className="mt-6 flex justify-between items-center pt-4 border-t border-gold/10 text-xs text-muted-foreground">
              <button
                type="button"
                onClick={() => setIsSubmitted(false)}
                className="hover:text-gold underline"
              >
                ← Edit Booking Details
              </button>
              <Link href="/" className="hover:text-gold underline">
                Return to Homepage →
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
