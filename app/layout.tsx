import type { Metadata, Viewport } from "next"
import type React from "react"
import { Barlow_Condensed, Barlow } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { StructuredData } from "@/components/seo/structured-data"
import { cn } from "@/lib/utils"

const displayFont = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
})

const sansFont = Barlow({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
})

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0E0F0C",
}

export const metadata: Metadata = {
  metadataBase: new URL("https://www.gymnationtrichy.com"),
  title: {
    default: "Coach Dharun — The Golden Boy of Trichy | Fitness Blog",
    template: "%s | Coach Dharun — The Golden Boy of Trichy",
  },
  description:
    "Science-backed fitness articles, transformation case studies, and free physique calculation tools by Dharneshvar Vetrivelan — 'The Golden Boy of Trichy'. 500K+ community.",
  keywords: [
    "Coach Dharun",
    "The Golden Boy of Trichy",
    "Dharneshvar Vetrivelan",
    "fitness blog Tamil Nadu",
    "body transformation case study",
    "progressive overload workout guide",
    "TDEE calculator India",
    "evidence based fitness blog",
    "nutrition guide Tamil Nadu",
    "body recomposition case study",
  ],
  authors: [{ name: "Coach Dharun (Dharneshvar Vetrivelan)", url: "https://www.gymnationtrichy.com" }],
  creator: "Coach Dharun",
  publisher: "Coach Dharun — The Golden Boy of Trichy",
  alternates: {
    canonical: "https://www.gymnationtrichy.com",
  },
  openGraph: {
    title: "Coach Dharun — The Golden Boy of Trichy | Fitness Blog",
    description:
      "Science-backed fitness articles, real transformation case studies, and free nutrition calculation tools by Coach Dharun.",
    url: "https://www.gymnationtrichy.com",
    siteName: "Coach Dharun — The Golden Boy of Trichy",
    images: [
      {
        url: "/images/about/story.png",
        width: 1200,
        height: 630,
        alt: "Coach Dharun — The Golden Boy of Trichy",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Coach Dharun — The Golden Boy of Trichy | Fitness Blog",
    description:
      "Science-backed fitness articles, real transformation case studies, and free nutrition tools by Coach Dharun.",
    images: ["/images/about/story.png"],
  },
  icons: {
    icon: [
      { url: "/images/logo.png", type: "image/png" },
      { url: "/favicon.png", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: "/images/logo.png",
    apple: "/images/logo.png",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={cn(
        "dark antialiased",
        displayFont.variable,
        sansFont.variable,
      )}
      suppressHydrationWarning
    >
      <head>
        <StructuredData />
      </head>
      <body className="grain-overlay overflow-x-hidden min-h-screen bg-background text-foreground selection:bg-gold selection:text-background-alt">
        <ThemeProvider defaultTheme="dark" forcedTheme="dark">
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
