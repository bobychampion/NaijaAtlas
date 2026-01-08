import { TrendingUp, TrendingDown, Minus } from 'lucide-react'
import { cn } from '@/lib/utils'

interface IndexCardProps {
  title: string
  value: number
  maxValue?: number
  description: string
  rating?: string
  change?: {
    value: number
    direction: 'up' | 'down' | 'stable'
    period: string
  }
  source: string
  color?: string
  className?: string
}

export function IndexCard({
  title,
  value,
  maxValue = 100,
  description,
  rating,
  change,
  source,
  color = '#2563EB',
  className,
}: IndexCardProps) {
  const percentage = (value / maxValue) * 100

  return (
    <div className={cn('card-base p-6', className)}>
      {/* Header */}
      <h3 className="font-semibold text-lg text-neutral-900 mb-4">{title}</h3>
      
      {/* Score Circle */}
      <div className="flex items-center gap-6 mb-6">
        <div className="relative w-24 h-24">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
            {/* Background circle */}
            <circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              stroke="#E5E5E5"
              strokeWidth="8"
            />
            {/* Progress circle */}
            <circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              stroke={color}
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={`${percentage * 2.64} ${264 - percentage * 2.64}`}
              className="transition-all duration-1000"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-2xl font-bold text-neutral-900">{value}</span>
          </div>
        </div>
        
        <div className="flex-1">
          {rating && (
            <span
              className="inline-block px-3 py-1 text-sm font-medium rounded-full mb-2"
              style={{ backgroundColor: `${color}15`, color }}
            >
              {rating}
            </span>
          )}
          <p className="text-sm text-neutral-600">{description}</p>
        </div>
      </div>
      
      {/* Change indicator */}
      {change && (
        <div className="flex items-center gap-2 mb-4 pb-4 border-b border-neutral-100">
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
            {change.direction === 'up' ? '+' : ''}
            {change.value} points {change.period}
          </span>
        </div>
      )}
      
      {/* Source */}
      <p className="text-xs text-neutral-400">Source: {source}</p>
    </div>
  )
}
