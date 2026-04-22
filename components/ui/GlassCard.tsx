import { HTMLAttributes } from 'react'
import { cn } from '@/utils/cn'

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  intensity?: 'low' | 'medium' | 'high'
  hover?: boolean
}

export function GlassCard({ 
  intensity = 'medium', 
  hover = true, 
  className, 
  children, 
  ...props 
}: GlassCardProps) {
  const intensities = {
    low: 'bg-white/5 backdrop-blur-sm',
    medium: 'bg-white/10 backdrop-blur-md',
    high: 'bg-white/20 backdrop-blur-lg',
  }

  return (
    <div
      className={cn(
        'border border-white/10 rounded-2xl transition-all',
        intensities[intensity],
        hover && 'hover:bg-white/15 hover:border-accent hover:-translate-y-1',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}