import Link from "next/link"
import Image from "next/image"
import { MapPin, Phone, Mail } from "lucide-react"
import { YoutubeIcon, InstagramIcon } from "@/components/ui/social-icons"

const socialLinks = [
  {
    label: "YouTube",
    href: "https://www.youtube.com/c/COACHDHARUN",
    icon: YoutubeIcon,
    handle: "@COACHDHARUN",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/gym_nation_trichy_puthur?utm_source=ig_web_button_share_sheet&igsi=ZDNlZDc0MzIxNw==",
    icon: InstagramIcon,
    handle: "@gym_nation_trichy_puthur",
  },
]

const navLinks = [
  { label: "About", href: "/#about" },
  { label: "Programs", href: "/#programs" },
  { label: "Calculators (BMI & Diet)", href: "/#calculators" },
  { label: "Book Session", href: "/book" },
  { label: "Content", href: "/#content" },
  { label: "Contact", href: "/#contact" },
]

export function Footer() {
  return (
    <footer
      className="border-t border-gold/10 bg-background-alt"
      aria-label="Site footer"
    >
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        {/* Top grid */}
        <div className="grid gap-12 lg:grid-cols-3">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <Link
              href="/"
              aria-label="Gym Nation home"
              className="flex items-center gap-3.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <Image
                src="/images/logo.png"
                alt="Gym Nation Crown Logo"
                width={52}
                height={52}
                unoptimized
                className="h-12 w-auto object-contain drop-shadow-[0_2px_12px_rgba(212,175,55,0.3)] transition-transform duration-300 group-hover:scale-105"
              />
              <span className="font-display text-3xl font-600 text-gold-gradient">
                THE GYM NATION
              </span>
            </Link>
            <p className="max-w-xs font-sans text-sm leading-relaxed text-muted-foreground">
              By Coach Dharun. Where elite strength coaching meets real body transformations. Puthur, Tiruchirappalli.
            </p>

            {/* Social */}
            <div className="flex flex-col gap-2.5 pt-2">
              {socialLinks.map(({ label, href, icon: Icon, handle }) => (
                <Link
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow us on ${label}`}
                  className="group flex items-center gap-2.5 rounded-md p-1.5 text-muted-foreground transition-all duration-200 hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <Icon
                    className="h-[18px] w-[18px] text-gold-muted transition-transform duration-200 group-hover:scale-110"
                  />
                  <span className="text-xs font-medium tracking-wide">{handle}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Nav */}
          <nav aria-label="Footer navigation">
            <p className="eyebrow mb-4 text-gold-muted">Navigate</p>
            <ul className="flex flex-col gap-3" role="list">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors duration-200 hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <p className="eyebrow mb-4 text-gold-muted">Visit Gym Nation</p>
            <address className="not-italic">
              <ul className="flex flex-col gap-4" role="list">
                <li>
                  <a
                    href="https://maps.app.goo.gl/vXKgtUA9tL3Q4irz8"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-3 text-sm text-muted-foreground transition-colors hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    <MapPin
                      size={17}
                      className="mt-0.5 shrink-0 text-gold-muted group-hover:text-gold"
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">
                      No.30, 31, Aruna Nagar, Puthur,
                      <br />
                      Bharthi Nagar, Tiruchirappalli,
                      <br />
                      Tamil Nadu 620017
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://maps.app.goo.gl/vXKgtUA9tL3Q4irz8"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded border border-gold/20 bg-gold/5 px-2.5 py-1 text-xs text-gold transition-colors hover:bg-gold/15"
                  >
                    Open in Google Maps ↗
                  </a>
                </li>
              </ul>
            </address>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-gold/10 pt-8 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Gym Nation. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Built with passion &amp; precision.
          </p>
        </div>
      </div>
    </footer>
  )
}
