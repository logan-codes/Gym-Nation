import type { Metadata } from "next"
import type React from "react"
import { Barlow_Condensed, Barlow } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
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

export const metadata: Metadata = {
  title: "GYM NATION Trichy | Best Gym & Fitness Center in Tiruchirappalli",
  description:
    "GYM NATION is the leading gym and fitness center in Trichy (Tiruchirappalli), Tamil Nadu. Expert personal trainers, strength training, cardio, yoga, and 90-day body transformation programs. 300+ lives transformed. Branches in KK Nagar & Puthur.",
  keywords: [
    "gym in Trichy",
    "best gym Tiruchirappalli",
    "fitness center Trichy",
    "personal trainer Trichy",
    "gym nation Trichy",
    "body transformation Trichy",
    "weight loss gym Trichy",
    "strength training Trichy",
    "cardio training Trichy",
    "yoga classes Trichy",
    "gym KK Nagar Trichy",
    "gym Puthur Trichy",
    "best fitness center Tamil Nadu",
    "affordable gym membership Trichy",
    "gym near me Trichy",
  ],
  openGraph: {
    title: "GYM NATION Trichy | Best Gym & Fitness Center in Tiruchirappalli",
    description:
      "Transform your body at GYM NATION, Trichy's premier fitness center. Expert trainers, modern equipment, and proven results. 300+ lives transformed. Join now!",
    type: "website",
    locale: "en_IN",
    siteName: "GYM NATION Trichy",
  },
  twitter: {
    card: "summary_large_image",
    title: "GYM NATION Trichy | Best Gym & Fitness Center in Tiruchirappalli",
    description:
      "Transform your body at GYM NATION, Trichy's premier fitness center. 300+ lives transformed in KK Nagar & Puthur.",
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
      <body className="grain-overlay">
        <ThemeProvider defaultTheme="dark" forcedTheme="dark">
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
