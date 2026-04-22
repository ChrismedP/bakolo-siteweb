'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { navigationItems } from '@/data/navigation'
import Button from '@/components/ui/Button'
import { Icon } from '@/components/shared/Icon'
import { cn } from '@/utils/cn'

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={cn(
      'fixed top-0 left-0 right-0 z-50 transition-all',
      isScrolled ? 'glass-nav' : 'bg-transparent'
    )}>
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="size-10 bg-accent flex items-center justify-center rounded-lg shadow-[0_0_15px_rgba(244,124,32,0.5)]">
            <Icon name="bolt" className="text-white font-bold" />
          </div>
          <h2 className="text-xl font-bold tracking-tight">
            FUTURE<span className="text-accent">PROOF</span>
          </h2>
        </Link>

        <div className="hidden md:flex items-center gap-10">
          {navigationItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sm font-medium hover:text-accent transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <Button>Get Started</Button>
        </div>
      </div>
    </nav>
  )
}