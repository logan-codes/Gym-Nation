import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { HeroSection } from "@/components/sections/hero-section"
import { AboutSection } from "@/components/sections/about-section"
import { ContentSection } from "@/components/sections/content-section"
import { ProgramsSection } from "@/components/sections/programs-section"
import { CalculatorsSection } from "@/components/sections/calculators-section"
import { TestimonialsSection } from "@/components/sections/testimonials-section"
import { GallerySection } from "@/components/sections/gallery-section"
import { CtaSection } from "@/components/sections/cta-section"
import { ContactSection } from "@/components/sections/contact-section"

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <HeroSection />
        <AboutSection />
        <ContentSection />
        <ProgramsSection />
        <CalculatorsSection />
        <TestimonialsSection />
        <GallerySection />
        <CtaSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
