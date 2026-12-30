'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import {
  CHRISTMAS_STATE_EVENT,
  CHRISTMAS_TRIGGER_EVENT,
} from '@/components/ChristmasTreeButton'

const CELEBRATION_DURATION_MS = 10_000
const YEAR_BURST_DELAY_MS = 1_150
const NEW_YEAR_LABEL = '2027'
const GREETING_WORDS = ['Happy', 'New', 'Year']

interface TrailPoint {
  x: number
  y: number
}

interface GoldenCrackerSpark {
  x: number
  y: number
  vx: number
  vy: number
  alpha: number
  decay: number
  size: number
  gravity: number
  friction: number
  color: string
  twinkle: boolean
  trail: TrailPoint[]
}

interface GoldDust {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  alpha: number
  phase: number
  speed: number
  color: string
}

const GOLD_PALETTE = [
  '#ffd700', // classic gold
  '#fde047', // bright gold
  '#fef08a', // champagne gold
  '#f59e0b', // warm amber gold
  '#d4af37', // metallic gold
  '#fffbeb', // warm ivory spark
]

const SPARKLE_STARS = [
  { top: '16%', left: '12%', size: 15, delay: '0s', color: '#fde047' },
  { top: '18%', left: '84%', size: 16, delay: '0.5s', color: '#ffd700' },
  { top: '48%', left: '8%', size: 12, delay: '1.0s', color: '#fef08a' },
  { top: '52%', left: '91%', size: 13, delay: '0.4s', color: '#fde047' },
  { top: '76%', left: '80%', size: 12, delay: '0.9s', color: '#f59e0b' },
]

export default function ChristmasCelebration() {
  const [isActive, setIsActive] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [runId, setRunId] = useState(0)

  const isActiveRef = useRef(false)
  const stopTimeoutRef = useRef<number | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const rafRef = useRef<number | null>(null)

  const broadcastState = useCallback((active: boolean) => {
    if (typeof window === 'undefined') return
    window.__xmasCelebrationActive = active
    window.dispatchEvent(
      new CustomEvent(CHRISTMAS_STATE_EVENT, { detail: { active } })
    )
  }, [])

  const stopCelebration = useCallback(() => {
    if (stopTimeoutRef.current !== null) {
      window.clearTimeout(stopTimeoutRef.current)
      stopTimeoutRef.current = null
    }
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }

    isActiveRef.current = false
    setIsActive(false)
    broadcastState(false)
  }, [broadcastState])

  const startCelebration = useCallback(() => {
    if (isActiveRef.current) return

    isActiveRef.current = true
    setIsActive(true)
    setRunId((prev) => prev + 1)
    broadcastState(true)

    // Auto-stop and clean up cleanly after exactly 10 seconds
    stopTimeoutRef.current = window.setTimeout(() => {
      stopCelebration()
    }, CELEBRATION_DURATION_MS)
  }, [broadcastState, stopCelebration])

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mediaQuery.matches)

    const handleChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleChange)
      return () => mediaQuery.removeEventListener('change', handleChange)
    }
    mediaQuery.addListener(handleChange)
    return () => mediaQuery.removeListener(handleChange)
  }, [])

  useEffect(() => {
    if (typeof window === 'undefined') return
    const handleTrigger = () => startCelebration()
    window.addEventListener(CHRISTMAS_TRIGGER_EVENT, handleTrigger)

    return () => {
      window.removeEventListener(CHRISTMAS_TRIGGER_EVENT, handleTrigger)
      stopCelebration()
    }
  }, [startCelebration, stopCelebration])

  // Background Golden Crackers & Shimmering Gold Dust Canvas Engine (10s)
  useEffect(() => {
    if (!isActive || reducedMotion) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = window.innerWidth
    let height = window.innerHeight
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resizeCanvas = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas, { passive: true })

    const isMobile = width < 640
    const sparks: GoldenCrackerSpark[] = []
    const dust: GoldDust[] = []

    const pickGold = () =>
      GOLD_PALETTE[Math.floor(Math.random() * GOLD_PALETTE.length)]

    // Seed floating golden sparkle dust across the viewport
    const dustCount = isMobile ? 28 : 48
    for (let i = 0; i < dustCount; i++) {
      dust.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: 0.3 + Math.random() * 0.65,
        size: 1.2 + Math.random() * 1.9,
        alpha: 0.3 + Math.random() * 0.5,
        phase: Math.random() * Math.PI * 2,
        speed: 0.035 + Math.random() * 0.05,
        color: pickGold(),
      })
    }

    const spawnGoldenCracker = (cx: number, cy: number, scale = 1) => {
      const count = Math.floor((isMobile ? 28 : 46) * scale)
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.16
        const maxSpeed = (isMobile ? 3.1 : 4.8) * scale
        const speed = (0.28 + Math.random() * 0.72) * maxSpeed
        sparks.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 0.88,
          decay: 0.011 + Math.random() * 0.007,
          size: 1.6 + Math.random() * 1.8,
          gravity: 0.044 + Math.random() * 0.016,
          friction: 0.964,
          color: i % 4 === 0 ? '#fffbeb' : pickGold(),
          twinkle: Math.random() < 0.6,
          trail: [],
        })
      }

      // Warm inner core sparks
      const coreCount = isMobile ? 8 : 14
      for (let i = 0; i < coreCount; i++) {
        const angle = Math.random() * Math.PI * 2
        const speed = (0.45 + Math.random() * 1.6) * scale
        sparks.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 0.82,
          decay: 0.018 + Math.random() * 0.01,
          size: 1.9 + Math.random() * 1.1,
          gravity: 0.02,
          friction: 0.95,
          color: '#fef08a',
          twinkle: true,
          trail: [],
        })
      }
    }

    // Opening trio of golden bursts
    spawnGoldenCracker(width * 0.18, height * 0.28, 1.05)
    spawnGoldenCracker(width * 0.82, height * 0.26, 1.05)
    spawnGoldenCracker(width * 0.5, height * 0.2, 0.85)

    const startTime = performance.now()
    let lastBurstTime = startTime
    let yearSalvoFired = false

    const drawFourPointStar = (
      x: number,
      y: number,
      radius: number,
      color: string,
      alpha: number
    ) => {
      ctx.save()
      ctx.globalAlpha = alpha
      ctx.fillStyle = color
      ctx.shadowBlur = 9
      ctx.shadowColor = '#ffd700'
      ctx.beginPath()
      ctx.moveTo(x, y - radius)
      ctx.quadraticCurveTo(x, y, x + radius, y)
      ctx.quadraticCurveTo(x, y, x, y + radius)
      ctx.quadraticCurveTo(x, y, x - radius, y)
      ctx.quadraticCurveTo(x, y, x, y - radius)
      ctx.fill()
      ctx.restore()
    }

    const renderFrame = (now: number) => {
      const elapsed = now - startTime
      ctx.clearRect(0, 0, width, height)

      // Celebratory trio burst right as "2027" animates in
      if (!yearSalvoFired && elapsed >= YEAR_BURST_DELAY_MS) {
        yearSalvoFired = true
        spawnGoldenCracker(width * 0.5, height * 0.52, 1.15)
        spawnGoldenCracker(width * 0.2, height * 0.4, 0.95)
        spawnGoldenCracker(width * 0.8, height * 0.4, 0.95)
      }

      // Lively golden cracker bursts up to 8.4s so sparks fade cleanly by 10s
      if (elapsed < 8400 && now - lastBurstTime > (isMobile ? 1150 : 820)) {
        const isLeft = Math.random() < 0.5
        const cx = isLeft
          ? width * (0.1 + Math.random() * 0.25)
          : width * (0.65 + Math.random() * 0.25)
        const cy = height * (0.16 + Math.random() * 0.46)
        spawnGoldenCracker(cx, cy, 0.8 + Math.random() * 0.3)

        if (!isMobile && Math.random() < 0.35) {
          spawnGoldenCracker(
            width * (0.28 + Math.random() * 0.44),
            height * (0.16 + Math.random() * 0.5),
            0.78
          )
        }
        lastBurstTime = now
      }

      // Floating golden sparkle dust
      const fadeOutFactor = elapsed > 8600 ? Math.max(0, 1 - (elapsed - 8600) / 1400) : 1
      for (let i = 0; i < dust.length; i++) {
        const d = dust[i]
        d.phase += d.speed
        d.x += d.vx + Math.sin(d.phase) * 0.22
        d.y += d.vy
        if (d.y > height + 10) {
          d.y = -10
          d.x = Math.random() * width
        }
        if (d.x < -10) d.x = width + 10
        if (d.x > width + 10) d.x = -10

        const twinkle = 0.45 + Math.abs(Math.sin(d.phase)) * 0.55
        drawFourPointStar(
          d.x,
          d.y,
          d.size * 1.8,
          d.color,
          d.alpha * twinkle * fadeOutFactor
        )
      }

      // Golden cracker sparks with glowing trails
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i]
        s.trail.push({ x: s.x, y: s.y })
        if (s.trail.length > 6) s.trail.shift()

        s.vx *= s.friction
        s.vy *= s.friction
        s.vy += s.gravity
        s.x += s.vx
        s.y += s.vy
        s.alpha -= s.decay

        if (s.alpha <= 0.02 || s.y > height + 24) {
          sparks.splice(i, 1)
          continue
        }

        const flicker = s.twinkle ? 0.55 + Math.random() * 0.45 : 1
        const drawAlpha = s.alpha * flicker

        if (s.trail.length > 1) {
          ctx.save()
          ctx.strokeStyle = s.color
          ctx.lineWidth = s.size * 0.78
          ctx.lineCap = 'round'
          ctx.globalAlpha = drawAlpha * 0.52
          ctx.beginPath()
          ctx.moveTo(s.trail[0].x, s.trail[0].y)
          for (let t = 1; t < s.trail.length; t++) {
            ctx.lineTo(s.trail[t].x, s.trail[t].y)
          }
          ctx.stroke()
          ctx.restore()
        }

        ctx.save()
        ctx.globalAlpha = drawAlpha
        ctx.fillStyle = s.color
        ctx.shadowBlur = 11
        ctx.shadowColor = '#ffd700'
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      }

      rafRef.current = window.requestAnimationFrame(renderFrame)
    }

    rafRef.current = window.requestAnimationFrame(renderFrame)

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current)
        rafRef.current = null
      }
      ctx.clearRect(0, 0, width, height)
    }
  }, [isActive, reducedMotion, runId])

  if (!isActive) return null

  let globalCharIndex = 0

  return (
    <div
      key={runId}
      className="fixed inset-0 z-[70] pointer-events-none overflow-hidden select-none"
      aria-live="polite"
      aria-label={`Happy New Year ${NEW_YEAR_LABEL} golden celebration`}
    >
      {/* Subtle Golden Ambient Glow around Viewport Edges */}
      <div
        className="absolute inset-0 xmas-edge-glow"
        style={{
          background:
            'radial-gradient(ellipse at top, rgba(255,215,0,0.07) 0%, transparent 48%), radial-gradient(ellipse at bottom, rgba(212,175,55,0.04) 0%, transparent 45%)',
        }}
      />

      {/* Full-Viewport Background Golden Crackers Canvas */}
      {!reducedMotion && (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none"
        />
      )}

      {/* Subtle Twinkling Golden Stars */}
      {SPARKLE_STARS.map((star, idx) => (
        <svg
          key={`ny-gold-star-${idx}`}
          viewBox="0 0 24 24"
          className={`absolute ${reducedMotion ? 'opacity-45' : 'xmas-sparkle-twinkle opacity-60'}`}
          style={{
            top: star.top,
            left: star.left,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animationDelay: star.delay,
          }}
          fill={star.color}
          aria-hidden="true"
        >
          <path d="M12 2L14.3 9.7L22 12L14.3 14.3L12 22L9.7 14.3L2 12L9.7 9.7L12 2Z" />
        </svg>
      ))}

      {/* Centered Two-Line Animated Typography Showcase (no dark shadow) */}
      <div className="fixed inset-0 z-[72] flex items-center justify-center px-3 sm:px-6 pt-12 md:pt-8 pointer-events-none">
        <div
          className={`relative flex flex-col items-center justify-center text-center ${
            reducedMotion ? '' : 'ny-combined-stage'
          }`}
        >
          {/* Subtle golden ring flare as 2027 enters */}
          {!reducedMotion && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-60 h-60 sm:w-80 sm:h-80 rounded-full border-2 border-[#ffd700]/45 ny-ring-expand opacity-0"
              style={{ animationDelay: `${YEAR_BURST_DELAY_MS}ms` }}
            />
          )}

          {/* Line 1: "Happy New Year" on ONE single line, slightly lighter bold weight */}
          <div
            className="whitespace-nowrap text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight flex items-center justify-center gap-x-2 sm:gap-x-4 md:gap-x-5"
            style={{
              filter: 'drop-shadow(0 0 18px rgba(255,215,0,0.45))',
            }}
            aria-hidden="true"
          >
            {GREETING_WORDS.map((word) => (
              <span key={word} className="inline-flex">
                {word.split('').map((char, idx) => {
                  const delayMs = globalCharIndex * 70
                  globalCharIndex += 1
                  return (
                    <span
                      key={`${word}-${idx}`}
                      className={
                        reducedMotion
                          ? 'text-[#ffd700]'
                          : 'ny-gold-shimmer-text ny-letter-reveal'
                      }
                      style={
                        reducedMotion
                          ? undefined
                          : { animationDelay: `${delayMs}ms, 0ms` }
                      }
                    >
                      {char}
                    </span>
                  )
                })}
              </span>
            ))}
          </div>

          {/* Line 2: "2027" on the next line, animated digit by digit right after */}
          <div className="mt-2 sm:mt-3 flex items-center justify-center gap-3 sm:gap-5">
            <span
              className={`h-[2px] w-10 sm:w-16 rounded-full bg-gradient-to-r from-transparent to-[#ffd700] ${
                reducedMotion ? '' : 'ny-sub-fade'
              }`}
              style={reducedMotion ? undefined : { animationDelay: `${YEAR_BURST_DELAY_MS - 100}ms` }}
            />
            <div
              className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold leading-none tracking-[0.14em] flex items-center justify-center"
              style={{
                filter: 'drop-shadow(0 0 22px rgba(255,215,0,0.5))',
              }}
              aria-hidden="true"
            >
              {NEW_YEAR_LABEL.split('').map((digit, idx) => (
                <span
                  key={`digit-${idx}`}
                  className={
                    reducedMotion
                      ? 'text-[#ffd700]'
                      : 'ny-gold-shimmer-text ny-digit-reveal'
                  }
                  style={
                    reducedMotion
                      ? undefined
                      : { animationDelay: `${YEAR_BURST_DELAY_MS + idx * 140}ms, 0ms` }
                  }
                >
                  {digit}
                </span>
              ))}
            </div>
            <span
              className={`h-[2px] w-10 sm:w-16 rounded-full bg-gradient-to-l from-transparent to-[#ffd700] ${
                reducedMotion ? '' : 'ny-sub-fade'
              }`}
              style={reducedMotion ? undefined : { animationDelay: `${YEAR_BURST_DELAY_MS - 100}ms` }}
            />
          </div>
        </div>
      </div>

      {/* Compact Control Pill (Bottom-Left to avoid Tawk.to widget on Bottom-Right) */}
      <div className="pointer-events-auto fixed bottom-4 left-4 z-[75] flex items-center gap-2 rounded-full bg-[#3b0610]/90 backdrop-blur-md text-white px-3.5 py-2 shadow-[0_10px_28px_rgba(0,0,0,0.35)] border border-[#d4af37]/60 text-xs font-semibold">
        <span className="text-sm leading-none" aria-hidden="true">
          ✨
        </span>
        <span className="text-[#fef08a] font-bold tracking-wide hidden sm:inline">
          New Year {NEW_YEAR_LABEL}
        </span>
        <button
          type="button"
          onClick={stopCelebration}
          aria-label="Stop New Year celebration"
          title="Stop celebration"
          className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white/15 hover:bg-red-600 transition-colors cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  )
}
