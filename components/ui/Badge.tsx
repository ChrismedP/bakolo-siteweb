import { HTMLAttributes } from 'react'
import { cn } from '@/utils/cn'

interface BadgeProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'accent'
  withPing?: boolean
}

export function Badge({ variant = 'accent', withPing = false, className, children, ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        'inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest w-fit',
        variant === 'accent' && 'bg-accent/10 border border-accent/20 text-accent',
        variant === 'default' && 'bg-white/10 border border-white/20 text-white',
        className
      )}
      {...props}
    >
      {withPing && (
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
        </span>
      )}
      {children}
    </div>
  )
}