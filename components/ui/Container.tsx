import { ElementType, ComponentPropsWithoutRef } from 'react'
import { cn } from '@/utils/cn'

type ContainerProps<T extends ElementType> = {
  as?: T
  className?: string
} & ComponentPropsWithoutRef<T>

export function Container<T extends ElementType = 'div'>({
  as,
  className,
  children,
  ...props
}: ContainerProps<T>) {
  const Component = as || 'div'

  return (
    <Component
      className={cn('max-w-7xl mx-auto px-6', className)}
      {...props}
    >
      {children}
    </Component>
  )
}
