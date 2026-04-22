import { HTMLAttributes } from 'react'
import { cn } from '@/utils/cn'

interface IconProps extends HTMLAttributes<HTMLSpanElement> {
  name: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  fill?: boolean
  weight?: number
}

export function Icon({ name, size = 'md', fill = false, weight = 400, className, ...props }: IconProps) {
  const sizes = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
    xl: 'text-3xl',
  }

  return (
    <span
      className={cn(
        'material-symbols-outlined',
        sizes[size],
        className
      )}
      style={{
        fontVariationSettings: `'FILL' ${fill ? 1 : 0}, 'wght' ${weight}`,
      }}
      {...props}
    >
      {name}
    </span>
  )
}