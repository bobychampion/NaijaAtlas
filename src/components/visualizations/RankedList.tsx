import { ChartWrapper } from './ChartWrapper'
import { DataSource } from '@/types'
import { cn } from '@/lib/utils'

interface RankedItem {
  rank?: number
  name: string
  value: number
  formattedValue?: string
  change?: number
  metadata?: string
}

interface RankedListProps {
  title: string
  subtitle?: string
  source: DataSource
  data: RankedItem[]
  maxItems?: number
  showBars?: boolean
  color?: string
  formatValue?: (value: number) => string
  className?: string
}

export function RankedList({
  title,
  subtitle,
  source,
  data,
  maxItems = 10,
  showBars = true,
  color = '#2563EB',
  formatValue,
  className,
}: RankedListProps) {
  const items = data.slice(0, maxItems)
  const maxValue = Math.max(...items.map(item => item.value))

  return (
    <ChartWrapper title={title} subtitle={subtitle} source={source} className={className}>
      <div className="space-y-3">
        {items.map((item, index) => {
          const barWidth = (item.value / maxValue) * 100
          const displayValue = item.formattedValue || (formatValue ? formatValue(item.value) : item.value.toLocaleString())
          
          return (
            <div key={item.name} className="relative">
              <div className="flex items-center gap-4">
                {/* Rank */}
                <div className="w-8 text-center">
                  <span className={cn(
                    'text-sm font-semibold',
                    index < 3 ? 'text-brand-green' : 'text-neutral-400'
                  )}>
                    {item.rank || index + 1}
                  </span>
                </div>
                
                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-4 mb-1">
                    <span className="font-medium text-neutral-900 truncate">
                      {item.name}
                    </span>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="font-semibold text-neutral-900">
                        {displayValue}
                      </span>
                      {item.change !== undefined && (
                        <span className={cn(
                          'text-xs font-medium',
                          item.change > 0 ? 'text-data-success' : item.change < 0 ? 'text-data-danger' : 'text-neutral-400'
                        )}>
                          {item.change > 0 ? '+' : ''}{item.change}%
                        </span>
                      )}
                    </div>
                  </div>
                  
                  {/* Bar */}
                  {showBars && (
                    <div className="h-2 bg-neutral-100 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${barWidth}%`,
                          backgroundColor: color,
                          opacity: 0.8 - (index * 0.05),
                        }}
                      />
                    </div>
                  )}
                  
                  {/* Metadata */}
                  {item.metadata && (
                    <p className="text-xs text-neutral-500 mt-1">{item.metadata}</p>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </ChartWrapper>
  )
}
