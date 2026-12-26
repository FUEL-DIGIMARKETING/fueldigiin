'use client'

import { useEffect, useId, useState } from 'react'

export const CHRISTMAS_TRIGGER_EVENT = 'xmas-celebration-trigger'
export const CHRISTMAS_STATE_EVENT = 'xmas-celebration-state'

export function triggerChristmasCelebration() {
  if (typeof window === 'undefined') return
  if (window.__xmasCelebrationActive) return
  window.dispatchEvent(new CustomEvent(CHRISTMAS_TRIGGER_EVENT))
}

declare global {
  interface Window {
    __xmasCelebrationActive?: boolean
  }
}

interface ChristmasTreeButtonProps {
  size?: 'sm' | 'md'
  className?: string
}

export default function ChristmasTreeButton({
  size = 'md',
  className = '',
}: ChristmasTreeButtonProps) {
  const [isActive, setIsActive] = useState(false)
  const uid = useId().replace(/:/g, '')
  const boxGradId = `nyGiftBox-${uid}`
  const lidGradId = `nyGiftLid-${uid}`
  const goldGradId = `nyGiftGold-${uid}`

  useEffect(() => {
    if (typeof window === 'undefined') return

    // Sync active state if mounted during a running celebration (e.g. route change / scroll navbar toggle)
    setIsActive(Boolean(window.__xmasCelebrationActive))

    const handleStateChange = (event: Event) => {
      const customEvent = event as CustomEvent<{ active?: boolean }>
      setIsActive(Boolean(customEvent.detail?.active))
    }

    window.addEventListener(CHRISTMAS_STATE_EVENT, handleStateChange)
    return () => {
      window.removeEventListener(CHRISTMAS_STATE_EVENT, handleStateChange)
    }
  }, [])

  const handleClick = () => {
    triggerChristmasCelebration()
  }

  const sizeClasses = size === 'sm' ? 'w-9 h-9 p-1' : 'w-11 h-11 p-1.5'

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={
        isActive
          ? 'New Year celebration is running'
          : 'Click to launch New Year 2027 crackers celebration'
      }
      aria-pressed={isActive}
      title={
        isActive
          ? 'Happy New Year 2027 celebration is running!'
          : 'Click the gift box for New Year fireworks!'
      }
      className={`group relative inline-flex items-center justify-center rounded-full shrink-0 border transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] focus-visible:ring-offset-2 ${sizeClasses} ${
        isActive
          ? 'bg-gradient-to-b from-amber-100 via-yellow-50 to-rose-50 border-[#d4af37] shadow-[0_0_18px_rgba(250,204,21,0.65)] ring-2 ring-[#d4af37]/60'
          : 'bg-gradient-to-b from-amber-50/95 via-white to-rose-50/80 border-[#d4af37]/40 shadow-sm hover:border-[#d4af37] hover:from-amber-100 hover:to-rose-50 hover:shadow-[0_0_18px_rgba(245,158,11,0.4)]'
      } ${className}`}
    >
      {/* Golden festive glow halo */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(250,204,21,0.38)_0%,transparent_72%)] transition-opacity duration-300 ${
          isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
        }`}
      />

      {/* Animated New Year Gift Box SVG */}
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`relative z-10 w-full h-full overflow-visible origin-bottom transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 ${
          isActive ? 'xmas-tree-active-glow' : 'xmas-tree-idle-bounce'
        }`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={boxGradId} x1="8" y1="20" x2="40" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#dc2626" />
            <stop offset="55%" stopColor="#b91c1c" />
            <stop offset="100%" stopColor="#7f1d1d" />
          </linearGradient>
          <linearGradient id={lidGradId} x1="6" y1="13" x2="42" y2="23" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ef4444" />
            <stop offset="100%" stopColor="#991b1b" />
          </linearGradient>
          <linearGradient id={goldGradId} x1="12" y1="5" x2="36" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="50%" stopColor="#facc15" />
            <stop offset="100%" stopColor="#d97706" />
          </linearGradient>
        </defs>

        {/* Sparkling New Year Stars Around the Gift */}
        <path
          d="M9 9L10 11.8L12.8 12.8L10 13.8L9 16.6L8 13.8L5.2 12.8L8 11.8L9 9Z"
          fill="#facc15"
          className="xmas-light-1"
        />
        <path
          d="M40 7L40.9 9.5L43.4 10.4L40.9 11.3L40 13.8L39.1 11.3L36.6 10.4L39.1 9.5L40 7Z"
          fill="#fb7185"
          className="xmas-light-2"
        />
        <circle cx="24" cy="4.5" r="1.4" fill="#fde047" className="xmas-light-3" />

        {/* Gift Box Body */}
        <rect
          x="9"
          y="22"
          width="30"
          height="21.5"
          rx="3"
          fill={`url(#${boxGradId})`}
          stroke="#7f1d1d"
          strokeWidth="0.6"
        />
        {/* Body Vertical Gold Ribbon */}
        <rect x="21" y="22" width="6" height="21.5" fill={`url(#${goldGradId})`} />
        {/* Body Horizontal Gold Ribbon */}
        <rect x="9" y="30.5" width="30" height="4.8" fill={`url(#${goldGradId})`} />
        {/* Subtle Inner Shadow Under Lid */}
        <rect x="9" y="22" width="30" height="2.4" fill="#000000" opacity="0.2" />

        {/* Gift Box Lid */}
        <rect
          x="6.5"
          y="15.5"
          width="35"
          height="7.5"
          rx="2.5"
          fill={`url(#${lidGradId})`}
          stroke="rgba(254,240,138,0.45)"
          strokeWidth="0.7"
        />
        {/* Lid Center Ribbon */}
        <rect x="21" y="15.5" width="6" height="7.5" fill={`url(#${goldGradId})`} />
        {/* Gloss Shine on Lid */}
        <rect x="9.5" y="17.2" width="9" height="1.8" rx="0.9" fill="#ffffff" opacity="0.38" />

        {/* Ornate Golden Bow Loops */}
        <path
          d="M24 15.8C20.2 6.8 11.2 7.2 12.6 13.4C13.6 17.5 20.1 16.4 24 15.8Z"
          fill={`url(#${goldGradId})`}
          stroke="#b45309"
          strokeWidth="0.7"
        />
        <path
          d="M24 15.8C27.8 6.8 36.8 7.2 35.4 13.4C34.4 17.5 27.9 16.4 24 15.8Z"
          fill={`url(#${goldGradId})`}
          stroke="#b45309"
          strokeWidth="0.7"
        />
        {/* Bow Center Knot */}
        <circle cx="24" cy="15.5" r="3" fill="#b45309" />
        <circle cx="24" cy="15" r="2.2" fill="#fde047" />
      </svg>

      {/* Pulsing golden dot when fireworks celebration is active */}
      {isActive && (
        <span
          aria-hidden="true"
          className="absolute -top-0.5 -right-0.5 flex h-2.5 w-2.5"
        >
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-400 border border-white" />
        </span>
      )}
    </button>
  )
}
