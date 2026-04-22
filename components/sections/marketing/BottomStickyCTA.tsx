'use client'

import { useState, useEffect } from 'react'
import { Icon } from '@/components/shared/Icon'
import Button from '@/components/ui/Button'

export function BottomStickyCTA() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling past hero section
      setIsVisible(window.scrollY > 600)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  if (!isVisible) return null

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-3rem)] max-w-lg">
      <div className="bg-primary/80 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-2xl flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-accent-orange/20 rounded-lg flex items-center justify-center">
            <Icon name="schedule" className="text-accent-orange" />
          </div>
          <div>
            <p className="text-white text-xs font-bold">Limited Slots for Q4</p>
            <p className="text-slate-400 text-[10px]">3 projects remaining this month.</p>
          </div>
        </div>
        <Button 
          variant="primary" 
          size="sm"
          className="bg-accent-orange text-white hover:brightness-110"
        >
          Book Audit
        </Button>
      </div>
    </div>
  )
}