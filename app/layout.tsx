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
  title: "Gym Nation | Coach Dharun · Puthur, Tiruchirappalli",
  description:
    "Gym Nation by Coach Dharun in Puthur, Trichy. Elite strength conditioning, personal training, online coaching, BMI & diet planning at No.30,31, Aruna Nagar, Puthur.",
  keywords: [
    "Gym Nation",
    "Gym Nation Trichy",
    "Coach Dharun",
    "Gym Nation Puthur",
    "Gym in Tiruchirappalli",
    "personal training Trichy",
    "fitness coaching Tamil Nadu",
    "online fitness coaching",
    "body transformation",
    "BMI calculator",
    "diet calculator",
  ],
  openGraph: {
    title: "Gym Nation | Coach Dharun · Puthur, Tiruchirappalli",
    description:
      "Transform your physique with Coach Dharun at Gym Nation Puthur, Trichy. Online and offline personal coaching sessions available.",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gym Nation | Coach Dharun · Trichy",
    description: "Elite fitness coaching in Puthur, Tiruchirappalli by Coach Dharun.",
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
