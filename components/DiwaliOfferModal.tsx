'use client'

import { useState, useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import { X, Phone, Calendar, ArrowRight } from 'lucide-react'

export default function DiwaliOfferModal() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()
  const timerRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    // Clear any existing timer on page change
    if (timerRef.current) clearTimeout(timerRef.current)
    setIsOpen(false)

    // Re-trigger 10s timer on every page navigation
    timerRef.current = setTimeout(() => {
      setIsOpen(true)
    }, 10000)

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [pathname])

  useEffect(() => {
    const handleOpen = () => setIsOpen(true)
    window.addEventListener('open-diwali-modal', handleOpen)
    return () => window.removeEventListener('open-diwali-modal', handleOpen)
  }, [])

  const handleClose = () => setIsOpen(false)

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-sm"
      onClick={handleClose}
      aria-modal="true"
      role="dialog"
    >
      <div
        className="relative w-full max-w-lg sm:max-w-xl bg-white rounded-3xl overflow-hidden shadow-2xl border-2 border-red-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-white/80 hover:bg-white text-gray-600 hover:text-gray-900 flex items-center justify-center shadow transition-colors"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Christmas Banner Image */}
        <img
          src="/assets/christmas-all-products.webp"
          alt="Christmas Offer"
          className="w-full h-auto block"
        />

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 p-5">
          <a
            href="https://meetings.fueldigi.in"
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleClose}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#870d23] to-[#a01129] hover:from-[#6b0a1c] hover:to-[#870d23] text-white font-bold px-6 py-3 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-[1.02] text-sm"
          >
            <Calendar className="w-4 h-4" />
            <span>Book a Free Demo Session</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <a
            href="tel:+918438240280"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-50 border border-gray-300 text-gray-800 font-bold px-6 py-3 rounded-2xl transition-colors text-sm shadow-sm"
          >
            <Phone className="w-4 h-4 text-[#870d23]" />
            <span>+91 84382 40280</span>
          </a>
        </div>
      </div>
    </div>
  )
}
