"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useInView, useMotionValue, useSpring } from "framer-motion"

interface AnimatedCounterProps {
  value: number
  prefix?: string
  suffix?: string
  duration?: number
  className?: string
}

export function AnimatedCounter({
  value,
  prefix = "",
  suffix = "",
  duration = 2.2,
  className = "",
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const [hasStarted, setHasStarted] = useState(false)
  const motionValue = useMotionValue(0)
  const springValue = useSpring(motionValue, {
    damping: 24,
    stiffness: 70,
    duration: duration * 1000,
  })
  const isInView = useInView(ref, { once: true, margin: "-5%" })

  useEffect(() => {
    if (isInView) {
      setHasStarted(true)
      motionValue.set(value)
    }
  }, [isInView, motionValue, value])

  useEffect(() => {
    const unsubscribe = springValue.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = `${prefix}${Math.floor(latest).toLocaleString()}${suffix}`
      }
    })
    return () => unsubscribe()
  }, [springValue, prefix, suffix])

  return (
    <motion.span
      className={`inline-block origin-center will-change-transform ${className}`}
      initial={{ scale: 1, filter: "drop-shadow(0 0 0px rgba(232,184,75,0))" }}
      animate={
        hasStarted
          ? {
              scale: [1, 1.28, 0.92, 1.12, 1],
              filter: [
                "drop-shadow(0 0 0px rgba(232,184,75,0))",
                "drop-shadow(0 0 20px rgba(232,184,75,0.9))",
                "drop-shadow(0 0 8px rgba(232,184,75,0.4))",
                "drop-shadow(0 0 14px rgba(232,184,75,0.6))",
                "drop-shadow(0 0 0px rgba(232,184,75,0))",
              ],
            }
          : { scale: 1 }
      }
      transition={{
        duration: duration,
        times: [0, 0.35, 0.65, 0.85, 1],
        ease: "easeInOut",
      }}
    >
      <span ref={ref}>
        {prefix}0{suffix}
      </span>
    </motion.span>
  )
}

/**
 * Smart counter helper that parses strings like "300+", "333K+", "500,000+", "30+"
 */
export function CounterBadge({
  text,
  className = "",
}: {
  text: string
  className?: string
}) {
  // If format is like "333K+"
  if (text.includes("K+")) {
    const num = parseFloat(text.replace("K+", ""))
    return <AnimatedCounter value={num} suffix="K+" className={className} />
  }
  if (text.includes("K")) {
    const num = parseFloat(text.replace("K", ""))
    return <AnimatedCounter value={num} suffix="K" className={className} />
  }
  // If format is like "300+"
  if (text.endsWith("+")) {
    const num = parseInt(text.replace("+", "").replace(/,/g, ""), 10)
    if (!isNaN(num)) {
      return <AnimatedCounter value={num} suffix="+" className={className} />
    }
  }
  // If format is like "4.4★"
  if (text.includes("★")) {
    return <span className={className}>{text}</span>
  }
  // Plain integer like "2" or "45"
  const plainNum = parseInt(text, 10)
  if (!isNaN(plainNum) && String(plainNum) === text.trim()) {
    return <AnimatedCounter value={plainNum} className={className} />
  }

  // Fallback to text
  return <span className={className}>{text}</span>
}
