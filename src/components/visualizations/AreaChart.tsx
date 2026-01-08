import {
  AreaChart as RechartsAreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { ChartWrapper } from './ChartWrapper'
import { DataSource } from '@/types'
import { formatCompactNumber } from '@/lib/utils'

interface AreaChartProps {
  title: string
  subtitle?: string
  source: DataSource
  data: Array<{ [key: string]: any }>
  dataKey: string
  xAxisKey?: string
  color?: string
  gradientFrom?: string
  gradientTo?: string
  showGrid?: boolean
  formatValue?: (value: number) => string
  className?: string
}

export function AreaChart({
  title,
  subtitle,
  source,
  data,
  dataKey,
  xAxisKey = 'year',
  color = '#2563EB',
  gradientFrom,
  gradientTo,
  showGrid = true,
  formatValue = formatCompactNumber,
  className,
}: AreaChartProps) {
  const gradientId = `gradient-${dataKey}`
  const fromColor = gradientFrom || color
  const toColor = gradientTo || `${color}10`

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white px-4 py-3 rounded-lg shadow-lg border border-neutral-100">
          <p className="font-medium text-neutral-900">{label}</p>
          <p className="text-sm text-neutral-600">
            {formatValue(payload[0].value)}
          </p>
        </div>
      )
    }
    return null
  }

  return (
    <ChartWrapper title={title} subtitle={subtitle} source={source} className={className}>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <RechartsAreaChart
            data={data}
            margin={{ top: 10, right: 10, left: 10, bottom: 10 }}
          >
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={fromColor} stopOpacity={0.3} />
                <stop offset="95%" stopColor={toColor} stopOpacity={0} />
              </linearGradient>
            </defs>
            
            {showGrid && (
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E5" />
            )}
            
            <XAxis
              dataKey={xAxisKey}
              tick={{ fill: '#737373', fontSize: 12 }}
              axisLine={{ stroke: '#E5E5E5' }}
            />
            
            <YAxis
              tickFormatter={formatValue}
              tick={{ fill: '#737373', fontSize: 12 }}
              axisLine={{ stroke: '#E5E5E5' }}
            />
            
            <Tooltip content={<CustomTooltip />} />
            
            <Area
              type="monotone"
              dataKey={dataKey}
              stroke={color}
              strokeWidth={2}
              fillOpacity={1}
              fill={`url(#${gradientId})`}
            />
          </RechartsAreaChart>
        </ResponsiveContainer>
      </div>
    </ChartWrapper>
  )
}
