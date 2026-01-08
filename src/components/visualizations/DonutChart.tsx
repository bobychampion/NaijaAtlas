import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from 'recharts'
import { ChartWrapper } from './ChartWrapper'
import { DataSource } from '@/types'
import { formatCompactNumber } from '@/lib/utils'

interface DonutChartProps {
  title: string
  subtitle?: string
  source: DataSource
  data: Array<{ name: string; value: number; color?: string }>
  colors?: string[]
  showLegend?: boolean
  innerRadius?: number
  outerRadius?: number
  formatValue?: (value: number) => string
  className?: string
}

const DEFAULT_COLORS = [
  '#2563EB',
  '#059669',
  '#D97706',
  '#7C3AED',
  '#DC2626',
  '#0891B2',
  '#EC4899',
]

export function DonutChart({
  title,
  subtitle,
  source,
  data,
  colors = DEFAULT_COLORS,
  showLegend = true,
  innerRadius = 60,
  outerRadius = 100,
  formatValue = formatCompactNumber,
  className,
}: DonutChartProps) {
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const entry = payload[0]
      const total = data.reduce((sum, d) => sum + d.value, 0)
      const percentage = ((entry.value / total) * 100).toFixed(1)
      
      return (
        <div className="bg-white px-4 py-3 rounded-lg shadow-lg border border-neutral-100">
          <div className="flex items-center gap-2 mb-1">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: entry.payload.fill }}
            />
            <span className="font-medium text-neutral-900">{entry.name}</span>
          </div>
          <p className="text-sm text-neutral-600">
            {formatValue(entry.value)} ({percentage}%)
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
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={innerRadius}
              outerRadius={outerRadius}
              paddingAngle={2}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.color || colors[index % colors.length]}
                />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            {showLegend && (
              <Legend
                iconType="circle"
                iconSize={10}
                layout="horizontal"
                verticalAlign="bottom"
              />
            )}
          </PieChart>
        </ResponsiveContainer>
      </div>
    </ChartWrapper>
  )
}
