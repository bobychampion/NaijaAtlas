import {
  LineChart as RechartsLineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'
import { ChartWrapper } from './ChartWrapper'
import { DataSource } from '@/types'
import { formatCompactNumber } from '@/lib/utils'

interface LineChartProps {
  title: string
  subtitle?: string
  source: DataSource
  data: Array<{ [key: string]: any }>
  lines: Array<{
    dataKey: string
    name: string
    color: string
    strokeWidth?: number
  }>
  xAxisKey?: string
  showGrid?: boolean
  showLegend?: boolean
  formatValue?: (value: number) => string
  className?: string
}

export function LineChart({
  title,
  subtitle,
  source,
  data,
  lines,
  xAxisKey = 'year',
  showGrid = true,
  showLegend = true,
  formatValue = formatCompactNumber,
  className,
}: LineChartProps) {
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white px-4 py-3 rounded-lg shadow-lg border border-neutral-100">
          <p className="font-medium text-neutral-900 mb-2">{label}</p>
          {payload.map((entry: any, index: number) => (
            <div key={index} className="flex items-center gap-2 text-sm">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: entry.color }}
              />
              <span className="text-neutral-600">{entry.name}:</span>
              <span className="font-medium text-neutral-900">
                {formatValue(entry.value)}
              </span>
            </div>
          ))}
        </div>
      )
    }
    return null
  }

  return (
    <ChartWrapper title={title} subtitle={subtitle} source={source} className={className}>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <RechartsLineChart
            data={data}
            margin={{ top: 10, right: 10, left: 10, bottom: 10 }}
          >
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
            
            {showLegend && (
              <Legend
                wrapperStyle={{ paddingTop: '20px' }}
                iconType="circle"
                iconSize={10}
              />
            )}
            
            {lines.map((line) => (
              <Line
                key={line.dataKey}
                type="monotone"
                dataKey={line.dataKey}
                name={line.name}
                stroke={line.color}
                strokeWidth={line.strokeWidth || 2}
                dot={{ fill: line.color, strokeWidth: 0, r: 4 }}
                activeDot={{ fill: line.color, strokeWidth: 0, r: 6 }}
              />
            ))}
          </RechartsLineChart>
        </ResponsiveContainer>
      </div>
    </ChartWrapper>
  )
}
