import type { Metadata } from "next"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { BookingForm } from "@/components/booking/booking-form"
import { MapPin, ShieldCheck, Flame, CalendarCheck, HelpCircle } from "lucide-react"

export const metadata: Metadata = {
  title: "Book a Session | Gym Nation Trichy · Coach Dharun",
  description:
    "Schedule your in-gym personal training session at Gym Nation Puthur, Trichy or book an online 1-on-1 fitness & nutrition consultation with Coach Dharun.",
}

const faqs = [
  {
    q: "Where does the offline session take place?",
    a: "Offline personal coaching is held at our premier facility: No.30, 31, Aruna Nagar, Puthur, Bharthi Nagar, Tiruchirappalli, Tamil Nadu 620017.",
  },
  {
    q: "How does the online coaching session work?",
    a: "Online sessions are conducted 1-on-1 via high-definition video call. We analyze your exercise form, review current nutrition, and set up your customized periodized workout and diet plan.",
  },
  {
    q: "What should I bring to my in-gym session?",
    a: "Bring clean training shoes, gym attire, a water bottle, and any questions about your fitness goals. We provide full equipment and locker facilities.",
  },
  {
    q: "Can beginners book a session with Coach Dharun?",
    a: "Absolutely. Over 60% of our successful transformations began with zero lifting background. Every program is calibrated to your current mobility and strength level.",
  },
]

export default function BookingPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="min-h-screen bg-background-alt pt-28 pb-20">
        <div className="mx-auto max-w-5xl px-6 lg:px-10">
          {/* Header Banner */}
          <div className="text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-xs text-gold">
              <Flame size={14} className="text-gold" />
              <span>Direct Coaching with Coach Dharun</span>
            </div>

            <h1 className="mt-5 font-display text-4xl font-light tracking-tight text-foreground sm:text-6xl lg:text-7xl">
              Book Your <span className="text-gold-shimmer italic">Session</span>
            </h1>

            <p className="mx-auto mt-4 max-w-2xl font-sans text-sm font-light leading-relaxed text-muted-foreground sm:text-base">
              Choose between an intensive in-person workout at our flagship Puthur Trichy studio or an online 1-on-1 fitness &amp; nutrition consultation.
            </p>

            {/* Gym Location Pill */}
            <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-2 rounded-sm border border-gold/20 bg-card px-4 py-2 text-xs text-muted-foreground">
              <MapPin size={14} className="text-gold shrink-0" />
              <span>Aruna Nagar, Puthur, Tiruchirappalli 620017</span>
              <a
                href="https://maps.app.goo.gl/vXKgtUA9tL3Q4irz8"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold font-medium hover:underline ml-1"
              >
                Maps ↗
              </a>
            </div>
          </div>

          {/* Main Booking Container */}
          <div className="mt-12 rounded-sm border border-gold/20 bg-card p-6 sm:p-10 shadow-2xl">
            <BookingForm />
          </div>

          {/* Perks Strip */}
          <div className="mt-16 grid gap-6 sm:grid-cols-3 text-center">
            <div className="rounded-sm border border-gold/10 bg-card p-5">
              <CalendarCheck className="mx-auto size-6 text-gold mb-2" />
              <h4 className="font-display text-lg text-foreground">Flexible Scheduling</h4>
              <p className="text-xs text-muted-foreground mt-1">Morning and evening slots tailored to your daily routine.</p>
            </div>
            <div className="rounded-sm border border-gold/10 bg-card p-5">
              <ShieldCheck className="mx-auto size-6 text-gold mb-2" />
              <h4 className="font-display text-lg text-foreground">Science-Backed</h4>
              <p className="text-xs text-muted-foreground mt-1">Biomechanically sound lifting protocols and evidence-based nutrition.</p>
            </div>
            <div className="rounded-sm border border-gold/10 bg-card p-5">
              <Flame className="mx-auto size-6 text-gold mb-2" />
              <h4 className="font-display text-lg text-foreground">Immediate WhatsApp Sync</h4>
              <p className="text-xs text-muted-foreground mt-1">Instant confirmation and direct communication with Coach Dharun.</p>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="mt-20 border-t border-gold/15 pt-12">
            <div className="flex items-center gap-2 mb-6">
              <HelpCircle className="size-5 text-gold" />
              <h2 className="font-display text-2xl text-foreground font-light">Frequently Asked Questions</h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {faqs.map(({ q, a }) => (
                <div key={q} className="rounded-sm border border-gold/10 bg-card p-5">
                  <p className="font-sans text-sm font-semibold text-foreground">{q}</p>
                  <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
