import { HTMLAttributes } from 'react'
import { cn } from '@/utils/cn'

interface GlassPanelProps extends HTMLAttributes<HTMLDivElement> {
  intensity?: 'low' | 'medium' | 'high'
  border?: boolean
  hover?: boolean
}

export function GlassPanel({ 
  intensity = 'medium', 
  border = true,
  hover = false,
  className, 
  children, 
  ...props 
}: GlassPanelProps) {
  const intensities = {
    low: 'bg-card-dark/50 backdrop-blur-sm',
    medium: 'bg-card-dark/70 backdrop-blur-md',
    high: 'bg-card-dark backdrop-blur-lg',
  }

  return (
    <div
      className={cn(
        'rounded-2xl transition-all',
        intensities[intensity],
        border && 'border border-border-subtle',
        hover && 'hover:border-accent-orange/50',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}