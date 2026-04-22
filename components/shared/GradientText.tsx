import { HTMLAttributes } from 'react'
import { cn } from '@/utils/cn'

interface GradientTextProps extends HTMLAttributes<HTMLSpanElement> {
  from?: string
  to?: string
}

export function GradientText({ 
  from = 'from-accent', 
  to = 'to-orange-300', 
  className, 
  children, 
  ...props 
}: GradientTextProps) {
  return (
    <span
      className={cn(
        'text-transparent bg-clip-text bg-gradient-to-r',
        from,
        to,
        className
      )}
      {...props}
    >
      {children}
    </span>
  )
}