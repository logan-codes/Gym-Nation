import type { Metadata } from "next"
import type React from "react"
import { Cormorant_Garamond, DM_Sans } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"

const displayFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
})

const sansFont = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Gym Nation — Elite Fitness & Personal Training",
  description:
    "Premium fitness studio led by influencer trainer. Transformative programs, elite coaching, and a community built for results. Join Gym Nation today.",
  keywords: [
    "gym",
    "fitness",
    "personal training",
    "workout",
    "elite coaching",
    "transformation",
  ],
  openGraph: {
    title: "Gym Nation — Elite Fitness & Personal Training",
    description:
      "Premium fitness studio led by influencer trainer. Join the movement.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gym Nation — Elite Fitness & Personal Training",
    description: "Premium fitness studio led by influencer trainer.",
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
