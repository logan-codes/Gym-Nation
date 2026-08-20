import Link from "next/link"
import Image from "next/image"
import { MapPin, Phone, Mail } from "lucide-react"
import { YoutubeIcon, InstagramIcon } from "@/components/ui/social-icons"

const socialLinks = [
  {
    label: "YouTube",
    href: "https://youtube.com/@gymnation",
    icon: YoutubeIcon,
    handle: "@GymNation",
  },
  {
    label: "Instagram",
    href: "https://instagram.com/gymnation",
    icon: InstagramIcon,
    handle: "@gymnation",
  },
]

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Content", href: "#content" },
  { label: "Programs", href: "#programs" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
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
              Where elite coaching meets personal brand. Transform your body,
              elevate your story.
            </p>

            {/* Social */}
            <div className="flex items-center gap-4 pt-2">
              {socialLinks.map(({ label, href, icon: Icon, handle }) => (
                <Link
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow us on ${label}`}
                  className="group flex items-center gap-2 rounded-md p-2 text-muted-foreground transition-all duration-200 hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <Icon
                    className="h-[18px] w-[18px] transition-transform duration-200 group-hover:scale-110"
                  />
                  <span className="text-xs">{handle}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Nav */}
          <nav aria-label="Footer navigation">
            <p className="eyebrow mb-4">Navigate</p>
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
            <p className="eyebrow mb-4">Find Us</p>
            <address className="not-italic">
              <ul className="flex flex-col gap-3" role="list">
                <li className="flex items-start gap-3 text-sm text-muted-foreground">
                  <MapPin
                    size={15}
                    className="mt-0.5 shrink-0 text-gold-muted"
                    aria-hidden="true"
                  />
                  <span>
                    123 Fitness Boulevard
                    <br />
                    New Delhi, 110001, IN
                  </span>
                </li>
                <li>
                  <Link
                    href="tel:+911234567890"
                    className="flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    <Phone size={15} className="text-gold-muted" aria-hidden="true" />
                    +91 12345 67890
                  </Link>
                </li>
                <li>
                  <Link
                    href="mailto:hello@gymnation.in"
                    className="flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    <Mail size={15} className="text-gold-muted" aria-hidden="true" />
                    hello@gymnation.in
                  </Link>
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
