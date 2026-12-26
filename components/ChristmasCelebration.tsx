'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import {
  CHRISTMAS_STATE_EVENT,
  CHRISTMAS_TRIGGER_EVENT,
} from '@/components/ChristmasTreeButton'

const CELEBRATION_DURATION_MS = 10_000
const NEW_YEAR_LABEL = '2027'

interface TrailPoint {
  x: number
  y: number
}

interface Rocket {
  x: number
  y: number
  vx: number
  vy: number
  targetY: number
  color: string
  secondaryColor: string
  style: 'chrysanthemum' | 'willow' | 'ring' | 'glitter'
  trail: TrailPoint[]
}

interface Particle {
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

const FIREWORK_PALETTES: Array<{ primary: string; secondary: string }> = [
  { primary: '#fde047', secondary: '#ffffff' },
  { primary: '#fb7185', secondary: '#fde047' },
  { primary: '#38bdf8', secondary: '#e0f2fe' },
  { primary: '#f59e0b', secondary: '#fef08a' },
  { primary: '#c084fc', secondary: '#f9a8d4' },
  { primary: '#34d399', secondary: '#fde047' },
  { primary: '#ef4444', secondary: '#facc15' },
]

const SPARKLE_STARS = [
  { top: '10%', left: '8%', size: 18, delay: '0s', color: '#fde047' },
  { top: '16%', left: '24%', size: 12, delay: '0.6s', color: '#ffffff' },
  { top: '12%', left: '76%', size: 20, delay: '0.3s', color: '#fde047' },
  { top: '20%', left: '90%', size: 14, delay: '1.1s', color: '#fb7185' },
  { top: '38%', left: '5%', size: 15, delay: '1.4s', color: '#38bdf8' },
  { top: '44%', left: '93%', size: 16, delay: '0.5s', color: '#fde047' },
  { top: '66%', left: '9%', size: 12, delay: '0.9s', color: '#fef08a' },
  { top: '62%', left: '87%', size: 15, delay: '1.2s', color: '#ffffff' },
  { top: '80%', left: '18%', size: 16, delay: '0.2s', color: '#fde047' },
  { top: '78%', left: '81%', size: 13, delay: '1.0s', color: '#c084fc' },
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
    // Prevent duplicate layers, timers, or restarting while already active
    if (isActiveRef.current) return

    isActiveRef.current = true
    setIsActive(true)
    setRunId((prev) => prev + 1)
    broadcastState(true)

    stopTimeoutRef.current = window.setTimeout(() => {
      stopCelebration()
    }, CELEBRATION_DURATION_MS)
  }, [broadcastState, stopCelebration])

  // Respect prefers-reduced-motion accessibility preference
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

  // Listen for trigger events from the Navbar / HeroSlider gift box button or logo
  useEffect(() => {
    if (typeof window === 'undefined') return
    const handleTrigger = () => startCelebration()
    window.addEventListener(CHRISTMAS_TRIGGER_EVENT, handleTrigger)

    return () => {
      window.removeEventListener(CHRISTMAS_TRIGGER_EVENT, handleTrigger)
      stopCelebration()
    }
  }, [startCelebration, stopCelebration])

  // Full-viewport transparent HTML5 Canvas New Year crackers & fireworks engine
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

    const rockets: Rocket[] = []
    const particles: Particle[] = []
    const styles: Rocket['style'][] = ['chrysanthemum', 'willow', 'ring', 'glitter']
    const startTime = performance.now()
    let lastLaunchTime = startTime - 500
    const isMobile = width < 640

    const explode = (
      x: number,
      y: number,
      color: string,
      secondaryColor: string,
      style: Rocket['style']
    ) => {
      const baseCount = isMobile ? 38 : 68

      if (style === 'ring') {
        const ringCount = isMobile ? 28 : 44
        for (let i = 0; i < ringCount; i++) {
          const angle = (Math.PI * 2 * i) / ringCount
          const speed = (isMobile ? 2.8 : 4.2) + Math.random() * 0.45
          particles.push({
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            alpha: 1,
            decay: 0.012 + Math.random() * 0.006,
            size: 2.6 + Math.random() * 1.2,
            gravity: 0.032,
            friction: 0.975,
            color,
            twinkle: false,
            trail: [],
          })
        }
        // Bright inner starburst core
        for (let i = 0; i < Math.floor(ringCount * 0.45); i++) {
          const angle = Math.random() * Math.PI * 2
          const speed = 1 + Math.random() * 2.1
          particles.push({
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            alpha: 1,
            decay: 0.016 + Math.random() * 0.008,
            size: 2.1 + Math.random() * 1,
            gravity: 0.025,
            friction: 0.96,
            color: secondaryColor,
            twinkle: true,
            trail: [],
          })
        }
        return
      }

      const count = style === 'willow' ? Math.floor(baseCount * 0.85) : baseCount
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.14
        const maxSpeed =
          style === 'willow'
            ? (isMobile ? 2.8 : 4.1)
            : (isMobile ? 3.5 : 5.4)
        const speed = (0.28 + Math.random() * 0.72) * maxSpeed
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay:
            style === 'willow'
              ? 0.0085 + Math.random() * 0.004
              : 0.012 + Math.random() * 0.008,
          size: style === 'willow' ? 2.2 : 2.3 + Math.random() * 1.4,
          gravity: style === 'willow' ? 0.068 : 0.045,
          friction: style === 'willow' ? 0.962 : 0.968,
          color: i % 3 === 0 ? secondaryColor : color,
          twinkle: style === 'glitter' || Math.random() < 0.25,
          trail: [],
        })
      }
    }

    const launchRocket = (presetXRatio?: number) => {
      const palette =
        FIREWORK_PALETTES[Math.floor(Math.random() * FIREWORK_PALETTES.length)]
      const style = styles[Math.floor(Math.random() * styles.length)]
      const xRatio = presetXRatio ?? 0.12 + Math.random() * 0.76
      const x = width * xRatio
      const targetY = height * (0.14 + Math.random() * 0.34)
      const vy = -(7.6 + Math.random() * 2.8) * (height < 640 ? 0.86 : 1)
      rockets.push({
        x,
        y: height + 10,
        vx: (Math.random() - 0.5) * 1.4,
        vy,
        targetY,
        color: palette.primary,
        secondaryColor: palette.secondary,
        style,
        trail: [],
      })
    }

    // Immediate opening trio of bursts for instant delight on click
    explode(width * 0.22, height * 0.3, '#fde047', '#ffffff', 'chrysanthemum')
    explode(width * 0.78, height * 0.26, '#fb7185', '#fde047', 'ring')
    launchRocket(0.5)

    const renderFrame = (now: number) => {
      const elapsed = now - startTime
      ctx.clearRect(0, 0, width, height)

      // Launch fresh rockets through the first 8.2s so final bursts fade gracefully by 10s
      if (elapsed < 8200 && now - lastLaunchTime > (isMobile ? 680 : 480)) {
        launchRocket()
        if (!isMobile && Math.random() < 0.42) {
          launchRocket()
        }
        lastLaunchTime = now
      }

      // Update & draw rising rockets
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i]
        r.trail.push({ x: r.x, y: r.y })
        if (r.trail.length > 9) r.trail.shift()

        r.x += r.vx
        r.y += r.vy
        r.vy += 0.095

        // Glowing tail
        for (let t = 0; t < r.trail.length; t++) {
          const p = r.trail[t]
          const ratio = (t + 1) / r.trail.length
          ctx.save()
          ctx.globalAlpha = ratio * 0.7
          ctx.fillStyle = '#fde047'
          ctx.beginPath()
          ctx.arc(p.x, p.y, 1.4 + ratio * 1.3, 0, Math.PI * 2)
          ctx.fill()
          ctx.restore()
        }

        // Rocket head spark
        ctx.save()
        ctx.fillStyle = '#ffffff'
        ctx.shadowBlur = 14
        ctx.shadowColor = r.color
        ctx.beginPath()
        ctx.arc(r.x, r.y, 3, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()

        if (r.y <= r.targetY || r.vy >= -0.8) {
          explode(r.x, r.y, r.color, r.secondaryColor, r.style)
          rockets.splice(i, 1)
        }
      }

      // Update & draw firework burst particles with crisp glowing trails
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]
        p.trail.push({ x: p.x, y: p.y })
        if (p.trail.length > 6) p.trail.shift()

        p.vx *= p.friction
        p.vy *= p.friction
        p.vy += p.gravity
        p.x += p.vx
        p.y += p.vy
        p.alpha -= p.decay

        if (p.alpha <= 0.02 || p.y > height + 24) {
          particles.splice(i, 1)
          continue
        }

        const flicker = p.twinkle ? 0.5 + Math.random() * 0.5 : 1
        const drawAlpha = p.alpha * flicker

        // Draw streak trail
        if (p.trail.length > 1) {
          ctx.save()
          ctx.strokeStyle = p.color
          ctx.lineWidth = p.size * 0.85
          ctx.lineCap = 'round'
          ctx.globalAlpha = drawAlpha * 0.55
          ctx.beginPath()
          ctx.moveTo(p.trail[0].x, p.trail[0].y)
          for (let t = 1; t < p.trail.length; t++) {
            ctx.lineTo(p.trail[t].x, p.trail[t].y)
          }
          ctx.stroke()
          ctx.restore()
        }

        // Draw glowing head
        ctx.save()
        ctx.globalAlpha = drawAlpha
        ctx.fillStyle = p.color
        ctx.shadowBlur = 12
        ctx.shadowColor = p.color
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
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

  return (
    <div
      key={runId}
      className="fixed inset-0 z-[70] pointer-events-none overflow-hidden select-none"
      aria-live="polite"
      aria-label={`Happy New Year ${NEW_YEAR_LABEL} fireworks celebration`}
    >
      {/* Subtle Golden & Rose Festive Edge Glow */}
      <div
        className="absolute inset-0 xmas-edge-glow"
        style={{
          background:
            'radial-gradient(ellipse at top, rgba(250,204,21,0.14) 0%, transparent 48%), radial-gradient(ellipse at bottom, rgba(135,13,35,0.12) 0%, transparent 45%)',
        }}
      />

      {/* Full-Viewport New Year Crackers & Fireworks Canvas */}
      {!reducedMotion && (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none"
        />
      )}

      {/* Elegant Twinkling Gold & Silver Stars */}
      {SPARKLE_STARS.map((star, idx) => (
        <svg
          key={`ny-star-${idx}`}
          viewBox="0 0 24 24"
          className={`absolute ${reducedMotion ? 'opacity-70' : 'xmas-sparkle-twinkle'}`}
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

      {/* Subtle Floating New Year Greeting Ribbon (Non-blocking, Below Fixed Navbar) */}
      <div className="absolute top-[152px] md:top-[132px] left-1/2 -translate-x-1/2 z-[72] px-4">
        <div
          className={`px-5 sm:px-7 py-2 rounded-full bg-gradient-to-r from-[#5a0716]/90 via-[#870d23]/90 to-[#5a0716]/90 backdrop-blur-md border border-[#fde047]/65 shadow-[0_12px_36px_rgba(0,0,0,0.35),0_0_24px_rgba(250,204,21,0.3)] flex items-center gap-2 whitespace-nowrap ${
            reducedMotion ? '' : 'ny-banner-pop'
          }`}
        >
          <span className="text-base sm:text-lg" aria-hidden="true">🎆</span>
          <span className="text-sm sm:text-base md:text-lg font-extrabold tracking-wide bg-gradient-to-r from-[#fef08a] via-white to-[#fde047] bg-clip-text text-transparent">
            Happy New Year {NEW_YEAR_LABEL}
          </span>
          <span className="text-base sm:text-lg" aria-hidden="true">✨</span>
        </div>
      </div>

      {/* Compact Control Pill (Bottom-Left to avoid Tawk.to widget on Bottom-Right) */}
      <div className="pointer-events-auto fixed bottom-4 left-4 z-[75] flex items-center gap-2 rounded-full bg-[#3b0610]/90 backdrop-blur-md text-white px-3.5 py-2 shadow-[0_10px_28px_rgba(0,0,0,0.35)] border border-[#d4af37]/60 text-xs font-semibold">
        <span className="text-sm leading-none" aria-hidden="true">
          🎉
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
