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
    href: "https://www.instagram.com/gymnation_trichy/",
    icon: InstagramIcon,
    handle: "@gymnation_trichy",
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
              Tiruchirappalli&apos;s leading gym and fitness center. Two branches: KK Nagar &amp; Puthur. Expert trainers, modern equipment, proven results.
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
            <p className="eyebrow mb-4 text-gold-muted">Visit GYM NATION</p>
            <address className="not-italic">
              <ul className="flex flex-col gap-4" role="list">
                <li>
                  <a
                    href="https://www.google.com/maps/place/GYM+NATION+TRICHY/@10.7625443,78.6808598,16.82z"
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
                      <strong className="text-foreground/80">KK Nagar:</strong> No. 10, Udayam Complex,
                      <br />
                      KK Nagar Main Rd, Sundar Nagar,
                      <br />
                      Tiruchirappalli 620021
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://maps.app.goo.gl/3AmBsAZuPhnzCVQm9"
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
                      <strong className="text-foreground/80">Puthur:</strong> No.30, 31, Aruna Nagar,
                      <br />
                      Bharthi Nagar, Tiruchirappalli 620017
                    </span>
                  </a>
                </li>
                <li className="flex flex-col gap-2">
                  <a
                    href="tel:+917338775274"
                    className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-gold"
                  >
                    <Phone size={15} className="text-gold-muted" aria-hidden="true" />
                    +91 733 877 5274
                  </a>
                  <a
                    href="tel:+919597762773"
                    className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-gold"
                  >
                    <Phone size={15} className="text-gold-muted" aria-hidden="true" />
                    +91 95977 62773
                  </a>
                  <a
                    href="mailto:gymnationtrichy@gmail.com"
                    className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-gold"
                  >
                    <Mail size={15} className="text-gold-muted" aria-hidden="true" />
                    gymnationtrichy@gmail.com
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
