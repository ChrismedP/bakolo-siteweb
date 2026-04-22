import { HTMLAttributes } from 'react'
import { cn } from '@/utils/cn'
import { Icon } from '@/components/shared/Icon'

interface MetricCardProps extends HTMLAttributes<HTMLDivElement> {
  label: string
  value: string | number
  trend?: number
  trendDirection?: 'up' | 'down'
  color?: 'white' | 'accent' | 'emerald'
  icon?: string
}

export function MetricCard({ 
  label, 
  value, 
  trend, 
  trendDirection = 'up',
  color = 'white',
  icon,
  className,
  ...props 
}: MetricCardProps) {
  const colors = {
    white: 'text-white',
    accent: 'text-accent-orange',
    emerald: 'text-emerald-400'
  }

  return (
    <div className={cn('text-center', className)} {...props}>
      {icon && (
        <div className="mb-2 flex justify-center">
          <Icon name={icon} size="sm" className="text-slate-500" />
        </div>
      )}
      <p className="text-slate-500 text-xs uppercase tracking-widest mb-1">{label}</p>
      <p className={cn('text-2xl font-bold', colors[color])}>{value}</p>
      {trend && (
        <p className={cn(
          'text-xs flex items-center justify-center gap-1 mt-1',
          trendDirection === 'up' ? 'text-emerald-400' : 'text-red-400'
        )}>
          {/* <Icon name={trendDirection === 'up' ? 'trending_up' : 'trending_down'} size="xs" /> */}
          <Icon name={trendDirection === 'up' ? 'trending_up' : 'trending_down'} />
          {trend}%
        </p>
      )}
    </div>
  )
}