'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { Volume2, VolumeX, X } from 'lucide-react'
import {
  CHRISTMAS_STATE_EVENT,
  CHRISTMAS_TRIGGER_EVENT,
} from '@/components/ChristmasTreeButton'

const CELEBRATION_DURATION_MS = 10_000

interface Snowflake {
  x: number
  y: number
  radius: number
  speedY: number
  speedX: number
  opacity: number
  wobblePhase: number
  wobbleSpeed: number
  isSparkle: boolean
  sparkleColor: string
}

const SPARKLE_STARS = [
  { top: '8%', left: '6%', size: 18, delay: '0s', color: '#fde047' },
  { top: '14%', left: '22%', size: 12, delay: '0.8s', color: '#ffffff' },
  { top: '11%', left: '78%', size: 20, delay: '0.4s', color: '#fde047' },
  { top: '18%', left: '91%', size: 14, delay: '1.3s', color: '#fef08a' },
  { top: '34%', left: '4%', size: 14, delay: '1.9s', color: '#ffffff' },
  { top: '42%', left: '94%', size: 16, delay: '0.6s', color: '#fde047' },
  { top: '62%', left: '8%', size: 12, delay: '1.1s', color: '#fef08a' },
  { top: '56%', left: '89%', size: 15, delay: '1.7s', color: '#ffffff' },
  { top: '76%', left: '16%', size: 18, delay: '0.3s', color: '#fde047' },
  { top: '74%', left: '82%', size: 14, delay: '1.5s', color: '#ffffff' },
  { top: '26%', left: '50%', size: 13, delay: '2.1s', color: '#fef08a' },
  { top: '68%', left: '46%', size: 11, delay: '0.9s', color: '#fde047' },
]

const GIFT_BOXES = [
  {
    id: 'gift-left-lg',
    positionClass: 'left-[2%] sm:left-[4%] bottom-0',
    sizeClass: 'w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24',
    delay: '0.2s',
    floatClass: 'xmas-gift-float-a',
    primary: '#b91c1c',
    secondary: '#991b1b',
    ribbon: '#facc15',
    ribbonDark: '#ca8a04',
    showOnMobile: true,
  },
  {
    id: 'gift-left-sm',
    positionClass: 'left-[13%] sm:left-[12%] md:left-[11%] bottom-0',
    sizeClass: 'w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16',
    delay: '0.45s',
    floatClass: 'xmas-gift-float-b',
    primary: '#15803d',
    secondary: '#14532d',
    ribbon: '#ef4444',
    ribbonDark: '#991b1b',
    showOnMobile: false,
  },
  {
    id: 'gift-mid-left',
    positionClass: 'left-[24%] md:left-[26%] bottom-0',
    sizeClass: 'w-12 h-12 md:w-14 md:h-14',
    delay: '0.8s',
    floatClass: 'xmas-gift-float-c',
    primary: '#fef3c7',
    secondary: '#fde68a',
    ribbon: '#b91c1c',
    ribbonDark: '#7f1d1d',
    showOnMobile: false,
  },
  {
    id: 'gift-mid-right',
    positionClass: 'right-[24%] md:right-[26%] bottom-0',
    sizeClass: 'w-12 h-12 md:w-14 md:h-14',
    delay: '0.65s',
    floatClass: 'xmas-gift-float-b',
    primary: '#b91c1c',
    secondary: '#7f1d1d',
    ribbon: '#f8fafc',
    ribbonDark: '#cbd5e1',
    showOnMobile: false,
  },
  {
    id: 'gift-right-sm',
    positionClass: 'right-[14%] sm:right-[13%] md:right-[12%] bottom-0',
    sizeClass: 'w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16',
    delay: '0.55s',
    floatClass: 'xmas-gift-float-a',
    primary: '#f59e0b',
    secondary: '#b45309',
    ribbon: '#dc2626',
    ribbonDark: '#7f1d1d',
    showOnMobile: false,
  },
  {
    id: 'gift-right-lg',
    positionClass: 'right-[2%] sm:right-[4%] bottom-0',
    sizeClass: 'w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24',
    delay: '0.35s',
    floatClass: 'xmas-gift-float-c',
    primary: '#166534',
    secondary: '#0f3d1f',
    ribbon: '#fde047',
    ribbonDark: '#ca8a04',
    showOnMobile: true,
  },
]

function GiftSvg({
  primary,
  secondary,
  ribbon,
  ribbonDark,
}: {
  primary: string
  secondary: string
  ribbon: string
  ribbonDark: string
}) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full drop-shadow-[0_6px_14px_rgba(0,0,0,0.28)]"
      aria-hidden="true"
    >
      {/* Golden sparkle rays */}
      <circle cx="14" cy="20" r="2.2" fill="#fde047" className="xmas-sparkle-twinkle" />
      <circle cx="67" cy="18" r="2" fill="#ffffff" className="xmas-sparkle-twinkle" />
      <circle cx="40" cy="6" r="1.8" fill="#fef08a" className="xmas-sparkle-twinkle" />

      {/* Ribbon Bow Left & Right Loops */}
      <path
        d="M40 24C34 10 19 10 21 20C22.4 26.8 33.5 25 40 24Z"
        fill={ribbon}
        stroke={ribbonDark}
        strokeWidth="1.2"
      />
      <path
        d="M40 24C46 10 61 10 59 20C57.6 26.8 46.5 25 40 24Z"
        fill={ribbon}
        stroke={ribbonDark}
        strokeWidth="1.2"
      />
      <circle cx="40" cy="23.5" r="4.2" fill={ribbonDark} />
      <circle cx="40" cy="22.8" r="3" fill={ribbon} />

      {/* Box Body */}
      <rect
        x="14"
        y="34"
        width="52"
        height="40"
        rx="4"
        fill={primary}
      />
      {/* Subtle shading on right half */}
      <rect
        x="40"
        y="34"
        width="26"
        height="40"
        rx="4"
        fill={secondary}
        opacity="0.35"
      />

      {/* Vertical Ribbon on Body */}
      <rect x="34.5" y="34" width="11" height="40" fill={ribbon} />
      {/* Horizontal Ribbon on Body */}
      <rect x="14" y="49" width="52" height="9" fill={ribbon} />
      <rect x="34.5" y="49" width="11" height="9" fill={ribbonDark} opacity="0.28" />

      {/* Lid Shadow */}
      <rect x="14" y="34" width="52" height="4" fill="#000000" opacity="0.16" />

      {/* Box Lid */}
      <rect
        x="10"
        y="24"
        width="60"
        height="12"
        rx="3.5"
        fill={primary}
        stroke="rgba(255,255,255,0.22)"
        strokeWidth="0.8"
      />
      <rect
        x="40"
        y="24"
        width="30"
        height="12"
        rx="3.5"
        fill={secondary}
        opacity="0.28"
      />
      {/* Lid Vertical Ribbon */}
      <rect x="34.5" y="24" width="11" height="12" fill={ribbon} />

      {/* Gloss Highlight */}
      <rect
        x="16"
        y="26"
        width="14"
        height="2.5"
        rx="1.25"
        fill="#ffffff"
        opacity="0.32"
      />
    </svg>
  )
}

function SantaSleighSvg() {
  return (
    <svg
      viewBox="0 0 320 130"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-56 sm:w-72 md:w-80 lg:w-[340px] h-auto drop-shadow-[0_12px_22px_rgba(0,0,0,0.32)]"
      aria-hidden="true"
    >
      {/* Golden Stardust Trail */}
      <circle cx="14" cy="92" r="2.2" fill="#fde047" opacity="0.85" className="xmas-sparkle-twinkle" />
      <circle cx="28" cy="82" r="1.6" fill="#ffffff" opacity="0.7" className="xmas-sparkle-twinkle" />
      <circle cx="42" cy="96" r="2.8" fill="#fef08a" opacity="0.8" className="xmas-sparkle-twinkle" />
      <circle cx="58" cy="88" r="1.9" fill="#fde047" opacity="0.65" className="xmas-sparkle-twinkle" />
      <path d="M6 88C28 95 56 90 76 82" stroke="#fde047" strokeWidth="1.5" strokeDasharray="3 5" opacity="0.65" />

      {/* Gift Sack in Sleigh Back */}
      <ellipse cx="92" cy="58" rx="19" ry="20" fill="#7c2d12" />
      <ellipse cx="90" cy="55" rx="16" ry="16" fill="#9a3412" />
      <rect x="81" y="34" width="10" height="12" rx="1.5" transform="rotate(-12 81 34)" fill="#15803d" />
      <rect x="85" y="33.5" width="2.4" height="12" transform="rotate(-12 85 33.5)" fill="#fde047" />
      <rect x="92" y="32" width="9" height="11" rx="1.5" transform="rotate(14 92 32)" fill="#facc15" />
      <rect x="95.5" y="32.3" width="2.2" height="11" transform="rotate(14 95.5 32.3)" fill="#dc2626" />

      {/* Santa Body */}
      <path
        d="M108 72C108 55 117 47 128 47C139 47 146 56 146 72H108Z"
        fill="#dc2626"
      />
      {/* Santa Belt */}
      <rect x="109" y="64" width="36" height="5" rx="2" fill="#171717" />
      <rect x="124" y="63.3" width="7" height="6.4" rx="1" fill="#fde047" />
      {/* Fur Trim Down Front */}
      <rect x="125" y="49" width="5" height="15" rx="2.5" fill="#ffffff" />

      {/* Santa Waving Arm */}
      <g className="xmas-santa-wave" style={{ transformOrigin: '139px 53px' }}>
        <path
          d="M138 53L153 38"
          stroke="#dc2626"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <circle cx="154" cy="36" r="4.2" fill="#ffffff" />
        <circle cx="156.5" cy="34" r="3.6" fill="#171717" />
      </g>

      {/* Santa Head */}
      <circle cx="127" cy="38" r="10.5" fill="#fed7aa" />
      {/* Fluffy White Beard */}
      <path
        d="M117.5 39.5C116.5 47 121 53.5 127.5 53.5C134 53.5 138.5 47 137 39.5C134 42.5 121 42.5 117.5 39.5Z"
        fill="#ffffff"
      />
      {/* Mustache */}
      <path
        d="M122 41C124 39.5 126.5 40.5 127.5 41.5C128.5 40.5 131 39.5 133 41"
        stroke="#f8fafc"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      {/* Eyes & Rosy Nose */}
      <circle cx="124" cy="36.2" r="1.15" fill="#1f2937" />
      <circle cx="131" cy="36.2" r="1.15" fill="#1f2937" />
      <circle cx="127.5" cy="38.6" r="1.8" fill="#fb7185" />

      {/* Santa Hat */}
      <path
        d="M117 33C117 22 127 17 135 22C139 24.5 142 29 144 33H117Z"
        fill="#dc2626"
      />
      <path
        d="M115 24C112 23 108 26 106 30C110 29 114 27 118 26Z"
        fill="#dc2626"
      />
      <rect x="115.5" y="31" width="24" height="5" rx="2.5" fill="#ffffff" />
      <circle cx="105.5" cy="30.5" r="3.8" fill="#ffffff" />

      {/* Ornate Red & Gold Sleigh */}
      <path
        d="M66 64C64 56 72 52 79 58C83 62 84 68 92 68H154C160 68 164 60 170 60C173 60 176 62 175 66C172 78 163 87 148 87H82C72 87 68 78 66 64Z"
        fill="#b91c1c"
        stroke="#fde047"
        strokeWidth="2.2"
      />
      <path d="M74 75H160" stroke="#facc15" strokeWidth="1.8" opacity="0.85" />

      {/* Sleigh Golden Runners */}
      <path
        d="M68 98H166C175 98 182 91 180 82"
        stroke="#f59e0b"
        strokeWidth="3.8"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M68 98H166C175 98 182 91 180 82"
        stroke="#fef08a"
        strokeWidth="1.4"
        strokeLinecap="round"
        fill="none"
      />
      <line x1="94" y1="87" x2="90" y2="98" stroke="#f59e0b" strokeWidth="3" />
      <line x1="146" y1="87" x2="150" y2="98" stroke="#f59e0b" strokeWidth="3" />

      {/* Golden Reins to Reindeer */}
      <path
        d="M150 61C176 64 202 58 232 54"
        stroke="#fde047"
        strokeWidth="1.6"
        fill="none"
      />
      <path
        d="M168 68C194 70 214 66 238 62"
        stroke="#f59e0b"
        strokeWidth="1.2"
        strokeDasharray="4 3"
        fill="none"
      />

      {/* Leaping Reindeer */}
      <g>
        {/* Back Legs */}
        <path d="M232 76L215 92" stroke="#78350f" strokeWidth="4.2" strokeLinecap="round" />
        <path d="M237 78L226 96" stroke="#92400e" strokeWidth="4.2" strokeLinecap="round" />
        {/* Front Legs */}
        <path d="M266 74L282 88" stroke="#78350f" strokeWidth="4.2" strokeLinecap="round" />
        <path d="M262 72L279 78" stroke="#92400e" strokeWidth="4.2" strokeLinecap="round" />
        {/* Tail */}
        <ellipse cx="222" cy="68" rx="4.5" ry="2.8" fill="#fef3c7" />
        {/* Body */}
        <ellipse cx="247" cy="70" rx="22" ry="10.5" transform="rotate(-6 247 70)" fill="#92400e" />
        <ellipse cx="247" cy="74" rx="16" ry="5" transform="rotate(-6 247 74)" fill="#b45309" opacity="0.65" />
        {/* Neck & Head */}
        <path
          d="M262 63L273 45L282 46L271 67Z"
          fill="#92400e"
        />
        <ellipse cx="279" cy="46" rx="10" ry="6.2" transform="rotate(8 279 46)" fill="#92400e" />
        {/* Ear */}
        <ellipse cx="270" cy="40" rx="4.5" ry="2.2" transform="rotate(-25 270 40)" fill="#78350f" />
        {/* Antlers */}
        <path
          d="M273 40L270 25M270 32L264 28M271 29L276 26"
          stroke="#fde68a"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M277 39L281 24M279 31L285 28"
          stroke="#fde68a"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Eye */}
        <circle cx="279" cy="44.5" r="1.3" fill="#111827" />
        {/* Glowing Rudolph Nose */}
        <circle cx="289.5" cy="47.5" r="5" fill="#ef4444" opacity="0.38" className="xmas-star-pulse" />
        <circle cx="289.5" cy="47.5" r="2.7" fill="#ef4444" />
        <circle cx="288.7" cy="46.8" r="0.9" fill="#ffffff" />
        {/* Red Festive Collar & Golden Bell */}
        <path d="M264 58L274 60" stroke="#dc2626" strokeWidth="3.8" strokeLinecap="round" />
        <circle cx="271" cy="62" r="2.5" fill="#fde047" />
      </g>
    </svg>
  )
}

export default function ChristmasCelebration() {
  const [isActive, setIsActive] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [runId, setRunId] = useState(0)

  const isActiveRef = useRef(false)
  const stopTimeoutRef = useRef<number | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const rafRef = useRef<number | null>(null)
  const audioCtxRef = useRef<AudioContext | null>(null)
  const chimeTimeoutRef = useRef<number | null>(null)

  const broadcastState = useCallback((active: boolean) => {
    if (typeof window === 'undefined') return
    window.__xmasCelebrationActive = active
    window.dispatchEvent(
      new CustomEvent(CHRISTMAS_STATE_EVENT, { detail: { active } })
    )
  }, [])

  const stopAudio = useCallback(() => {
    if (chimeTimeoutRef.current !== null) {
      window.clearTimeout(chimeTimeoutRef.current)
      chimeTimeoutRef.current = null
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {})
      audioCtxRef.current = null
    }
  }, [])

  // Synthesize a gentle magical holiday bell chime using Web Audio API (no external audio assets needed)
  const playBellChime = useCallback(() => {
    if (typeof window === 'undefined') return
    stopAudio()

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!AudioCtx) return

    const ctx = new AudioCtx()
    audioCtxRef.current = ctx
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {})
    }

    // Gentle celesta/bell melody played softly across the 10-second celebration
    const melody: Array<{ freq: number; time: number; dur: number }> = [
      { freq: 659.25, time: 0.0, dur: 0.42 },
      { freq: 659.25, time: 0.28, dur: 0.42 },
      { freq: 659.25, time: 0.56, dur: 0.7 },
      { freq: 659.25, time: 1.12, dur: 0.42 },
      { freq: 659.25, time: 1.4, dur: 0.42 },
      { freq: 659.25, time: 1.68, dur: 0.7 },
      { freq: 659.25, time: 2.24, dur: 0.35 },
      { freq: 783.99, time: 2.52, dur: 0.35 },
      { freq: 523.25, time: 2.8, dur: 0.42 },
      { freq: 587.33, time: 3.08, dur: 0.32 },
      { freq: 659.25, time: 3.36, dur: 1.1 },
    ]
    const notes = [
      ...melody,
      ...melody.map((n) => ({ ...n, time: n.time + 4.9 })),
    ]

    notes.forEach(({ freq, time, dur }) => {
      const start = ctx.currentTime + time
      const osc = ctx.createOscillator()
      const overtone = ctx.createOscillator()
      const gain = ctx.createGain()

      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, start)

      overtone.type = 'triangle'
      overtone.frequency.setValueAtTime(freq * 2, start)

      const overtoneGain = ctx.createGain()
      overtoneGain.gain.setValueAtTime(0.08, start)

      gain.gain.setValueAtTime(0.0001, start)
      gain.gain.exponentialRampToValueAtTime(0.14, start + 0.02)
      gain.gain.exponentialRampToValueAtTime(0.0001, start + dur)

      osc.connect(gain)
      overtone.connect(overtoneGain)
      overtoneGain.connect(gain)
      gain.connect(ctx.destination)

      osc.start(start)
      overtone.start(start)
      osc.stop(start + dur + 0.05)
      overtone.stop(start + dur + 0.05)
    })

    chimeTimeoutRef.current = window.setTimeout(() => {
      stopAudio()
    }, CELEBRATION_DURATION_MS)
  }, [stopAudio])

  const stopCelebration = useCallback(() => {
    if (stopTimeoutRef.current !== null) {
      window.clearTimeout(stopTimeoutRef.current)
      stopTimeoutRef.current = null
    }
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
    stopAudio()

    isActiveRef.current = false
    setIsActive(false)
    setIsMuted(false)
    broadcastState(false)
  }, [broadcastState, stopAudio])

  const startCelebration = useCallback(() => {
    // Prevent duplicate layers, timers, or restarting while already active
    if (isActiveRef.current) return

    isActiveRef.current = true
    setIsActive(true)
    setIsMuted(false)
    setRunId((prev) => prev + 1)
    broadcastState(true)
    playBellChime()

    stopTimeoutRef.current = window.setTimeout(() => {
      stopCelebration()
    }, CELEBRATION_DURATION_MS)
  }, [broadcastState, playBellChime, stopCelebration])

  const toggleSound = () => {
    if (isMuted) {
      setIsMuted(false)
      playBellChime()
    } else {
      setIsMuted(true)
      stopAudio()
    }
  }

  // Track prefers-reduced-motion accessibility preference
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

  // Listen for trigger events from any Navbar / HeroSlider Christmas tree button
  useEffect(() => {
    if (typeof window === 'undefined') return
    const handleTrigger = () => startCelebration()
    window.addEventListener(CHRISTMAS_TRIGGER_EVENT, handleTrigger)

    return () => {
      window.removeEventListener(CHRISTMAS_TRIGGER_EVENT, handleTrigger)
      stopCelebration()
    }
  }, [startCelebration, stopCelebration])

  // Smooth full-viewport HTML5 Canvas snowfall + golden sparkle motes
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

    const flakeCount = width < 640 ? 65 : width < 1024 ? 95 : 130
    const sparkleColors = ['#fde047', '#fef08a', '#fb7185', '#86efac']

    const createFlake = (startAtTop = false): Snowflake => {
      const isSparkle = Math.random() < 0.14
      return {
        x: Math.random() * width,
        y: startAtTop ? -Math.random() * 40 - 6 : Math.random() * height,
        radius: isSparkle ? Math.random() * 1.8 + 1.2 : Math.random() * 3.8 + 1.2,
        speedY: isSparkle ? Math.random() * 1.1 + 0.45 : Math.random() * 1.8 + 0.65,
        speedX: (Math.random() - 0.5) * 0.45,
        opacity: isSparkle ? Math.random() * 0.5 + 0.4 : Math.random() * 0.58 + 0.35,
        wobblePhase: Math.random() * Math.PI * 2,
        wobbleSpeed: Math.random() * 0.025 + 0.008,
        isSparkle,
        sparkleColor: sparkleColors[Math.floor(Math.random() * sparkleColors.length)],
      }
    }

    const flakes: Snowflake[] = Array.from({ length: flakeCount }, () => createFlake(false))

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height)

      for (let i = 0; i < flakes.length; i++) {
        const flake = flakes[i]
        flake.wobblePhase += flake.wobbleSpeed
        flake.y += flake.speedY
        flake.x += flake.speedX + Math.sin(flake.wobblePhase) * 0.55

        if (flake.y > height + 12) {
          flakes[i] = createFlake(true)
          continue
        }
        if (flake.x > width + 12) flake.x = -10
        if (flake.x < -12) flake.x = width + 10

        ctx.save()
        if (flake.isSparkle) {
          const twinkle = 0.55 + Math.sin(flake.wobblePhase * 3) * 0.45
          ctx.globalAlpha = flake.opacity * twinkle
          ctx.fillStyle = flake.sparkleColor
          ctx.shadowBlur = 10
          ctx.shadowColor = flake.sparkleColor
          ctx.beginPath()
          ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2)
          ctx.fill()
        } else {
          ctx.globalAlpha = flake.opacity
          const gradient = ctx.createRadialGradient(
            flake.x,
            flake.y,
            0,
            flake.x,
            flake.y,
            flake.radius * 1.4
          )
          gradient.addColorStop(0, 'rgba(255,255,255,0.98)')
          gradient.addColorStop(0.55, 'rgba(255,255,255,0.75)')
          gradient.addColorStop(1, 'rgba(255,255,255,0)')
          ctx.fillStyle = gradient
          ctx.beginPath()
          ctx.arc(flake.x, flake.y, flake.radius * 1.4, 0, Math.PI * 2)
          ctx.fill()
        }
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
      aria-label="Christmas celebration animation"
    >
      {/* Subtle Warm Magical Edge Glow */}
      <div
        className="absolute inset-0 xmas-edge-glow"
        style={{
          background:
            'radial-gradient(ellipse at top, rgba(250,204,21,0.12) 0%, transparent 48%), radial-gradient(ellipse at bottom, rgba(185,28,28,0.1) 0%, transparent 45%), inset 0 0 80px rgba(255,255,255,0.08)',
        }}
      />

      {/* Full-Viewport Snowfall & Festive Particles Canvas */}
      {!reducedMotion && (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none"
        />
      )}

      {/* Calm Static Snow Dots for Reduced-Motion Users */}
      {reducedMotion && (
        <div className="absolute inset-0 opacity-70">
          {SPARKLE_STARS.map((star, idx) => (
            <span
              key={`rm-snow-${idx}`}
              className="absolute w-2 h-2 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.9)]"
              style={{ top: star.top, left: star.left }}
            />
          ))}
        </div>
      )}

      {/* Twinkling Golden & White Stars */}
      {SPARKLE_STARS.map((star, idx) => (
        <svg
          key={`star-${idx}`}
          viewBox="0 0 24 24"
          className={`absolute ${reducedMotion ? 'opacity-65' : 'xmas-sparkle-twinkle'}`}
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

      {/* Flying Santa Claus & Sleigh with Reindeer */}
      {!reducedMotion && (
        <div className="absolute top-[16%] sm:top-[18%] left-0 xmas-santa-fly-ltr">
          <SantaSleighSvg />
        </div>
      )}

      {/* Popping & Gently Floating Wrapped Christmas Gift Boxes Along Bottom Edge */}
      <div className="absolute inset-x-0 bottom-0 h-28 sm:h-32 pointer-events-none">
        {GIFT_BOXES.map((gift) => (
          <div
            key={gift.id}
            className={`absolute ${gift.positionClass} ${gift.sizeClass} ${
              gift.showOnMobile ? 'block' : 'hidden sm:block'
            } ${reducedMotion ? '' : 'xmas-gift-pop'}`}
            style={{ animationDelay: gift.delay }}
          >
            <div className={`w-full h-full ${reducedMotion ? '' : gift.floatClass}`}>
              <GiftSvg
                primary={gift.primary}
                secondary={gift.secondary}
                ribbon={gift.ribbon}
                ribbonDark={gift.ribbonDark}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Compact Floating Celebration Control Pill (Bottom-Left to avoid Tawk.to widget on Bottom-Right) */}
      <div className="pointer-events-auto fixed bottom-4 left-4 z-[75] flex items-center gap-2 rounded-full bg-[#0f3d1f]/90 backdrop-blur-md text-white px-3.5 py-2 shadow-[0_10px_28px_rgba(0,0,0,0.3)] border border-[#d4af37]/60 text-xs font-semibold">
        <span className="text-sm leading-none" aria-hidden="true">
          🎄
        </span>
        <span className="text-[#fef08a] font-bold tracking-wide hidden sm:inline">
          Merry Christmas
        </span>
        <button
          type="button"
          onClick={toggleSound}
          aria-label={isMuted ? 'Play Christmas chime sound' : 'Mute Christmas chime sound'}
          title={isMuted ? 'Play festive chime' : 'Mute chime'}
          className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white/15 hover:bg-[#c41e3a] transition-colors cursor-pointer"
        >
          {isMuted ? (
            <VolumeX className="w-3.5 h-3.5" />
          ) : (
            <Volume2 className="w-3.5 h-3.5 text-[#fde047]" />
          )}
        </button>
        <button
          type="button"
          onClick={stopCelebration}
          aria-label="Stop Christmas celebration"
          title="Stop celebration"
          className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white/15 hover:bg-red-600 transition-colors cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  )
}
