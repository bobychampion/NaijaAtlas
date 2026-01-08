import { TrendingUp, TrendingDown, Minus } from 'lucide-react'
import { cn } from '@/lib/utils'

interface StatCardProps {
  label: string
  value: string
  subtitle?: string
  change?: {
    value: number
    direction: 'up' | 'down' | 'stable'
    period: string
  }
  source?: string
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

export function StatCard({
  label,
  value,
  subtitle,
  change,
  source,
  className,
  size = 'md',
}: StatCardProps) {
  const sizeClasses = {
    sm: {
      container: 'p-4',
      label: 'text-xs',
      value: 'text-3xl',
      subtitle: 'text-xs',
    },
    md: {
      container: 'p-6',
      label: 'text-sm',
      value: 'text-4xl md:text-5xl',
      subtitle: 'text-sm',
    },
    lg: {
      container: 'p-8',
      label: 'text-base',
      value: 'text-5xl md:text-6xl lg:text-7xl',
      subtitle: 'text-base',
    },
  }

  return (
    <div className={cn('card-base', sizeClasses[size].container, className)}>
      <p className={cn('font-medium text-neutral-500 mb-2', sizeClasses[size].label)}>
        {label}
      </p>
      
      <p className={cn('font-bold text-neutral-900 tracking-tight', sizeClasses[size].value)}>
        {value}
      </p>
      
      {subtitle && (
        <p className={cn('text-neutral-500 mt-1', sizeClasses[size].subtitle)}>
          {subtitle}
        </p>
      )}
      
      {change && (
        <div className="flex items-center gap-1.5 mt-3">
          {change.direction === 'up' && (
            <TrendingUp className="w-4 h-4 text-data-success" />
          )}
          {change.direction === 'down' && (
            <TrendingDown className="w-4 h-4 text-data-danger" />
          )}
          {change.direction === 'stable' && (
            <Minus className="w-4 h-4 text-neutral-400" />
          )}
          <span
            className={cn(
              'text-sm font-medium',
              change.direction === 'up' && 'text-data-success',
              change.direction === 'down' && 'text-data-danger',
              change.direction === 'stable' && 'text-neutral-400'
            )}
          >
            {change.direction === 'up' && '+'}
            {change.value}%
          </span>
          <span className="text-sm text-neutral-400">{change.period}</span>
        </div>
      )}
      
      {source && (
        <p className="text-xs text-neutral-400 mt-4 pt-4 border-t border-neutral-100">
          Source: {source}
        </p>
      )}
    </div>
  )
}
