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
    default: "GYM NATION Trichy | Best Gym & Fitness Center in Tiruchirappalli",
    template: "%s | GYM NATION Trichy",
  },
  description:
    "GYM NATION is the #1 gym in Trichy (Tiruchirappalli). Founded by Coach Dharun with 300+ body transformations. 30+ imported biomechanical equipment, 90-day Fat-to-Fit programs, and certified personal trainers in KK Nagar & Puthur.",
  keywords: [
    "gym in Trichy",
    "best gym Tiruchirappalli",
    "gym nation Trichy",
    "coach dharun",
    "golden boy of trichy",
    "body transformation Trichy",
    "personal trainer Trichy",
    "weight loss gym Trichy",
    "biggest gym in KK Nagar",
    "gym near Bishop Heber College",
    "strength training Trichy",
    "90 day fat to fit challenge",
    "bodybuilding coach Trichy",
    "fitness center Trichy",
    "gym near me Trichy",
  ],
  authors: [{ name: "Coach Dharun", url: "https://www.gymnationtrichy.com" }],
  creator: "GYM NATION",
  publisher: "GYM NATION Trichy",
  alternates: {
    canonical: "https://www.gymnationtrichy.com",
  },
  openGraph: {
    title: "GYM NATION Trichy | Best Gym & Fitness Center in Tiruchirappalli",
    description:
      "Transform your body with Coach Dharun at GYM NATION Trichy. 300+ transformations, imported machinery, and proven fat-loss results in KK Nagar & Puthur.",
    url: "https://www.gymnationtrichy.com",
    siteName: "GYM NATION Trichy",
    images: [
      {
        url: "/images/about/ourstory.jpg",
        width: 1200,
        height: 630,
        alt: "Coach Dharun & Gym Nation Trichy Transformations",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "GYM NATION Trichy | Best Gym & Fitness Center in Tiruchirappalli",
    description:
      "Transform your physique with Coach Dharun. 300+ documented transformations in KK Nagar & Puthur, Trichy.",
    images: ["/images/about/ourstory.jpg"],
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
  other: {
    "geo.region": "IN-TN",
    "geo.placename": "Tiruchirappalli",
    "geo.position": "10.7625443;78.6808598",
    "ICBM": "10.7625443, 78.6808598",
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
