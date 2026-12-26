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
  const treeDarkId = `xmasTreeDark-${uid}`
  const treeTopId = `xmasTreeTop-${uid}`
  const starGradId = `xmasStarGrad-${uid}`
  const potGradId = `xmasPotGrad-${uid}`

  useEffect(() => {
    if (typeof window === 'undefined') return

    // Sync initial state in case the tree mounts during an active celebration (e.g. route change / scroll navbar toggle)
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

  const sizeClasses =
    size === 'sm' ? 'w-9 h-9 p-1' : 'w-11 h-11 p-1.5'

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={
        isActive
          ? 'Christmas celebration is running'
          : 'Click to start Christmas celebration animation'
      }
      aria-pressed={isActive}
      title={
        isActive
          ? 'Christmas celebration is running!'
          : 'Click for a Christmas Surprise!'
      }
      className={`group relative inline-flex items-center justify-center rounded-full shrink-0 border transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c41e3a] focus-visible:ring-offset-2 ${sizeClasses} ${
        isActive
          ? 'bg-gradient-to-b from-amber-50 via-red-50 to-emerald-50 border-[#d4af37] shadow-[0_0_16px_rgba(250,204,21,0.55)] ring-2 ring-[#d4af37]/60'
          : 'bg-gradient-to-b from-emerald-50/90 to-white border-emerald-700/20 shadow-sm hover:border-[#c41e3a]/50 hover:from-red-50 hover:to-amber-50 hover:shadow-[0_0_16px_rgba(196,30,58,0.28)]'
      } ${className}`}
    >
      {/* Subtle festive halo glow on hover/active */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(250,204,21,0.32)_0%,transparent_70%)] transition-opacity duration-300 ${
          isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
        }`}
      />

      {/* Animated SVG Christmas Tree */}
      <svg
        viewBox="0 0 48 54"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`relative z-10 w-full h-full overflow-visible origin-bottom transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3 ${
          isActive ? 'xmas-tree-active-glow' : 'xmas-tree-idle-bounce'
        }`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={treeDarkId} x1="24" y1="8" x2="24" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1b8a46" />
            <stop offset="65%" stopColor="#0e5b2c" />
            <stop offset="100%" stopColor="#093f1e" />
          </linearGradient>
          <linearGradient id={treeTopId} x1="24" y1="7" x2="24" y2="23" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#26a655" />
            <stop offset="100%" stopColor="#116934" />
          </linearGradient>
          <linearGradient id={starGradId} x1="24" y1="1" x2="24" y2="11" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="55%" stopColor="#facc15" />
            <stop offset="100%" stopColor="#d97706" />
          </linearGradient>
          <linearGradient id={potGradId} x1="18" y1="43" x2="30" y2="51" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#dc2626" />
            <stop offset="100%" stopColor="#7f1d1d" />
          </linearGradient>
        </defs>

        {/* Star Topper Halo */}
        <circle
          cx="24"
          cy="6.5"
          r="5.5"
          fill="#fde047"
          opacity="0.35"
          className="xmas-star-pulse"
        />

        {/* Golden Star */}
        <path
          d="M24 1.5L25.65 4.95L29.45 5.45L26.68 8.08L27.38 11.85L24 10.02L20.62 11.85L21.32 8.08L18.55 5.45L22.35 4.95L24 1.5Z"
          fill={`url(#${starGradId})`}
          stroke="#b45309"
          strokeWidth="0.45"
          strokeLinejoin="round"
          className="xmas-star-pulse"
        />

        {/* Tree Trunk */}
        <rect x="21" y="40.5" width="6" height="5" rx="1" fill="#6b3a1f" />

        {/* Festive Red Base / Pot */}
        <path
          d="M17.5 44.5H30.5L29 50.5C28.8 51.2 28.2 51.7 27.5 51.7H20.5C19.8 51.7 19.2 51.2 19 50.5L17.5 44.5Z"
          fill={`url(#${potGradId})`}
          stroke="#d4af37"
          strokeWidth="0.9"
        />
        <rect x="16.5" y="43.5" width="15" height="2.2" rx="1" fill="#d4af37" />

        {/* Bottom Pine Tier */}
        <path
          d="M24 24L6.5 41.2C6 41.7 6.35 42.5 7.05 42.5H40.95C41.65 42.5 42 41.7 41.5 41.2L24 24Z"
          fill={`url(#${treeDarkId})`}
        />
        {/* Middle Pine Tier */}
        <path
          d="M24 15.5L9.5 31.2C9 31.7 9.35 32.5 10.05 32.5H37.95C38.65 32.5 39 31.7 38.5 31.2L24 15.5Z"
          fill={`url(#${treeDarkId})`}
        />
        {/* Top Pine Tier */}
        <path
          d="M24 8.5L13.2 21.8C12.75 22.35 13.14 23.15 13.84 23.15H34.16C34.86 23.15 35.25 22.35 34.8 21.8L24 8.5Z"
          fill={`url(#${treeTopId})`}
        />

        {/* Delicate Snow Highlights on Branch Edges */}
        <path
          d="M15.2 22.1Q19.5 23.8 24 21.9Q28.5 23.8 32.8 22.1"
          stroke="#ffffff"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.72"
        />
        <path
          d="M11.8 31.4Q17.8 33.4 24 31.2Q30.2 33.4 36.2 31.4"
          stroke="#ffffff"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.62"
        />

        {/* Subtle Gold Garlands */}
        <path
          d="M17.5 19.2Q24 22.2 30.8 18.8"
          stroke="#fde047"
          strokeWidth="0.9"
          strokeLinecap="round"
          opacity="0.75"
        />
        <path
          d="M14.2 27.6Q24 31.6 34.4 27.4"
          stroke="#fde047"
          strokeWidth="0.95"
          strokeLinecap="round"
          opacity="0.75"
        />
        <path
          d="M10.4 37.2Q24 41.8 37.8 37.0"
          stroke="#fde047"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.75"
        />

        {/* Blinking Colorful Christmas Lights / Ornaments */}
        <circle cx="21" cy="15.5" r="1.7" fill="#ef4444" className="xmas-light-1" />
        <circle cx="27.2" cy="17.8" r="1.5" fill="#fde047" className="xmas-light-2" />
        <circle cx="18.2" cy="20.6" r="1.4" fill="#38bdf8" className="xmas-light-3" />

        <circle cx="16.5" cy="27.4" r="1.8" fill="#fbbf24" className="xmas-light-2" />
        <circle cx="24" cy="25.6" r="1.75" fill="#ef4444" className="xmas-light-3" />
        <circle cx="31.2" cy="28" r="1.65" fill="#34d399" className="xmas-light-1" />
        <circle cx="20.8" cy="30.2" r="1.45" fill="#fffbeb" className="xmas-light-4" />
        <circle cx="27.5" cy="30.4" r="1.45" fill="#fb7185" className="xmas-light-2" />

        <circle cx="12.6" cy="36.8" r="1.9" fill="#ef4444" className="xmas-light-3" />
        <circle cx="18.8" cy="38.8" r="1.7" fill="#38bdf8" className="xmas-light-1" />
        <circle cx="24.5" cy="35.6" r="1.85" fill="#fde047" className="xmas-light-4" />
        <circle cx="30.2" cy="39" r="1.75" fill="#fb7185" className="xmas-light-2" />
        <circle cx="35.6" cy="37" r="1.8" fill="#34d399" className="xmas-light-3" />
        <circle cx="16" cy="34.2" r="1.3" fill="#fffbeb" className="xmas-light-1" />
        <circle cx="32.2" cy="34.4" r="1.3" fill="#fde047" className="xmas-light-4" />
      </svg>

      {/* Tiny pulsing gold indicator when celebration is active */}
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
