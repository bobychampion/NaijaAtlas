import {
  BarChart as RechartsBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts'
import { ChartWrapper } from './ChartWrapper'
import { DataSource } from '@/types'
import { formatCompactNumber } from '@/lib/utils'

interface BarChartProps {
  title: string
  subtitle?: string
  source: DataSource
  data: Array<{ name: string; value: number; [key: string]: any }>
  dataKey?: string
  nameKey?: string
  color?: string
  colors?: string[]
  horizontal?: boolean
  showGrid?: boolean
  formatValue?: (value: number) => string
  className?: string
}

export function BarChart({
  title,
  subtitle,
  source,
  data,
  dataKey = 'value',
  nameKey = 'name',
  color = '#2563EB',
  colors,
  horizontal = false,
  showGrid = true,
  formatValue = formatCompactNumber,
  className,
}: BarChartProps) {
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
          <RechartsBarChart
            data={data}
            layout={horizontal ? 'vertical' : 'horizontal'}
            margin={{ top: 10, right: 10, left: 10, bottom: 10 }}
          >
            {showGrid && (
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#E5E5E5"
                vertical={!horizontal}
                horizontal={horizontal}
              />
            )}
            
            {horizontal ? (
              <>
                <XAxis
                  type="number"
                  tickFormatter={formatValue}
                  tick={{ fill: '#737373', fontSize: 12 }}
                  axisLine={{ stroke: '#E5E5E5' }}
                />
                <YAxis
                  type="category"
                  dataKey={nameKey}
                  tick={{ fill: '#737373', fontSize: 12 }}
                  axisLine={{ stroke: '#E5E5E5' }}
                  width={100}
                />
              </>
            ) : (
              <>
                <XAxis
                  dataKey={nameKey}
                  tick={{ fill: '#737373', fontSize: 12 }}
                  axisLine={{ stroke: '#E5E5E5' }}
                />
                <YAxis
                  tickFormatter={formatValue}
                  tick={{ fill: '#737373', fontSize: 12 }}
                  axisLine={{ stroke: '#E5E5E5' }}
                />
              </>
            )}
            
            <Tooltip content={<CustomTooltip />} />
            
            <Bar dataKey={dataKey} radius={[4, 4, 0, 0]}>
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={colors ? colors[index % colors.length] : color}
                />
              ))}
            </Bar>
          </RechartsBarChart>
        </ResponsiveContainer>
      </div>
    </ChartWrapper>
  )
}
