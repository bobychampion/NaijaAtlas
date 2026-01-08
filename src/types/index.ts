// Data Category Types
export interface DataCategory {
  id: string
  name: string
  slug: string
  description: string
  icon: string
  color: string
  visualizationCount: number
}

// Visualization Types
export type ChartType = 
  | 'bar' 
  | 'line' 
  | 'area' 
  | 'pie' 
  | 'donut' 
  | 'heatmap' 
  | 'choropleth' 
  | 'ranked-list' 
  | 'index-card'

export interface DataSource {
  name: string
  url?: string
  year: number
  coverage?: string
}

export interface Visualization {
  id: string
  title: string
  subtitle: string
  chartType: ChartType
  categoryId: string
  data: any[]
  dataSource: DataSource
  lastUpdated: string
  metadata?: {
    unit?: string
    methodology?: string
    notes?: string
  }
}

// Stat Card Types
export interface StatCard {
  id: string
  label: string
  value: number
  formattedValue: string
  change?: {
    value: number
    direction: 'up' | 'down' | 'stable'
    period: string
  }
  source: string
}

// Nigeria Geographic Types
export interface NigeriaState {
  code: string
  name: string
  capital: string
  zone: GeopoliticalZone
  population?: number
  area?: number
}

export type GeopoliticalZone = 
  | 'North Central'
  | 'North East'
  | 'North West'
  | 'South East'
  | 'South South'
  | 'South West'

// Map Data Types
export interface MapDataPoint {
  stateCode: string
  stateName: string
  value: number
  formattedValue?: string
}

export interface MapConfig {
  title: string
  subtitle: string
  colorScale: string[]
  valueRange: [number, number]
  unit?: string
  source: DataSource
}

// Navigation Types
export interface NavItem {
  label: string
  href: string
  children?: NavItem[]
}
