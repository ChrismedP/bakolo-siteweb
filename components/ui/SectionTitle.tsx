import { cn } from '@/utils/cn'

interface SectionTitleProps {
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  className?: string
}

export function SectionTitle({ title, subtitle, align = 'left', className }: SectionTitleProps) {
  return (
    <div className={cn(
      'flex flex-col mb-16',
      align === 'center' && 'text-center items-center',
      className
    )}>
      <h2 className="text-3xl md:text-4xl font-bold mb-4">{title}</h2>
      {subtitle && <p className="text-slate-400 max-w-2xl">{subtitle}</p>}
      <div className={cn(
        'h-1 w-20 bg-accent mt-4',
        align === 'center' && 'mx-auto'
      )} />
    </div>
  )
}