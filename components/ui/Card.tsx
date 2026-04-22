import { HTMLAttributes } from 'react'
import { cn } from '@/utils/cn'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'glow' | 'popular'
}

export function Card({ variant = 'default', className, children, ...props }: CardProps) {
  const variants = {
    default: 'bg-card-dark/50 border border-white/10 hover:border-white/20',
    glow: 'bg-card-dark border border-white/5 glow-orange',
    popular: 'bg-primary border-2 border-accent shadow-[0_0_40px_rgba(244,124,32,0.15)]',
  }

  return (
    <div
      className={cn(
        'rounded-xl transition-all',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}