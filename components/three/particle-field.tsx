"use client"

import * as React from "react"
import { useEffect, useRef } from "react"

interface SpeedLine {
  x: number
  y: number
  length: number
  speed: number
  opacity: number
  width: number
  colorIndex: number
  delay: number
}

// High-energy speed-line canvas animation — gym/athletic aesthetic
export function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const colors = [
      "rgba(232, 184, 75,",  // gold
      "rgba(255, 211, 92,",  // gold-light
      "rgba(200, 134, 11,",  // gold-deep
      "rgba(232, 50, 26,",   // power-red
      "rgba(255, 80, 40,",   // power-red-light
    ]

    let animationId: number
    let lines: SpeedLine[] = []
    let width = 0
    let height = 0

    function resize() {
      if (!canvas) return
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }

    function createLine(): SpeedLine {
      return {
        x: -200,
        y: Math.random() * height,
        length: 60 + Math.random() * 350,
        speed: 6 + Math.random() * 18,
        opacity: 0.12 + Math.random() * 0.45,
        width: 0.5 + Math.random() * 2.5,
        colorIndex: Math.random() < 0.8 ? Math.floor(Math.random() * 3) : 3 + Math.floor(Math.random() * 2),
        delay: Math.random() * 60,
      }
    }

    function initLines() {
      lines = Array.from({ length: 55 }, createLine)
      // Stagger starting positions
      lines.forEach((line, i) => {
        line.x = Math.random() * width * 1.2
        line.delay = (i * 7) % 90
      })
    }

    let frame = 0

    function draw() {
      if (!ctx || !canvas) return

      // Dark overlay — slight trail for motion blur feel
      ctx.fillStyle = "rgba(8, 9, 9, 0.18)"
      ctx.fillRect(0, 0, width, height)

      frame++

      lines.forEach((line) => {
        if (frame < line.delay) return

        line.x += line.speed

        // Draw speed line with gradient
        const grad = ctx.createLinearGradient(line.x, 0, line.x + line.length, 0)
        const color = colors[line.colorIndex]
        grad.addColorStop(0, `${color}0)`)
        grad.addColorStop(0.3, `${color}${line.opacity})`)
        grad.addColorStop(1, `${color}0)`)

        ctx.beginPath()
        ctx.moveTo(line.x, line.y)
        ctx.lineTo(line.x + line.length, line.y)
        ctx.strokeStyle = grad
        ctx.lineWidth = line.width
        ctx.stroke()

        // Add a bright core to some lines
        if (line.opacity > 0.35) {
          const brightGrad = ctx.createLinearGradient(line.x, 0, line.x + line.length * 0.6, 0)
          brightGrad.addColorStop(0, `${color}0)`)
          brightGrad.addColorStop(0.5, `${color}${Math.min(line.opacity * 1.5, 0.9)})`)
          brightGrad.addColorStop(1, `${color}0)`)
          ctx.beginPath()
          ctx.moveTo(line.x + line.length * 0.1, line.y)
          ctx.lineTo(line.x + line.length * 0.7, line.y)
          ctx.strokeStyle = brightGrad
          ctx.lineWidth = line.width * 0.4
          ctx.stroke()
        }

        // Reset when offscreen
        if (line.x > width + 400) {
          Object.assign(line, {
            ...createLine(),
            x: -line.length - Math.random() * 200,
            y: Math.random() * height,
            delay: 0,
          })
        }
      })

      // Occasional bright pulse flashes — gym energy burst
      if (frame % 180 === 0 || frame % 247 === 0) {
        const px = Math.random() * width
        const py = Math.random() * height
        const rad = ctx.createRadialGradient(px, py, 0, px, py, 120 + Math.random() * 80)
        const isRed = Math.random() > 0.6
        rad.addColorStop(0, isRed ? "rgba(232, 50, 26, 0.12)" : "rgba(232, 184, 75, 0.12)")
        rad.addColorStop(1, "rgba(8, 9, 9, 0)")
        ctx.fillStyle = rad
        ctx.fillRect(0, 0, width, height)
      }

      animationId = requestAnimationFrame(draw)
    }

    resize()
    initLines()
    // Clear to dark start
    ctx.fillStyle = "#080909"
    ctx.fillRect(0, 0, width, height)
    draw()

    const handleResize = () => {
      resize()
      initLines()
    }
    window.addEventListener("resize", handleResize)

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener("resize", handleResize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full"
      style={{ mixBlendMode: "screen" }}
      aria-hidden="true"
    />
  )
}
