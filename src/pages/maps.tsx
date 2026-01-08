import Head from 'next/head'
import { useState } from 'react'
import { nigeriaStates, geopoliticalZones, getStatesByZone } from '@/data/states'
import { cn, formatCompactNumber } from '@/lib/utils'

const metrics = [
  { id: 'population', name: 'Population', unit: 'people' },
  { id: 'density', name: 'Population Density', unit: 'per km²' },
]

// Mock density data
const stateDensity: Record<string, number> = {
  'LA': 6871, 'KN': 630, 'AN': 1215, 'IM': 1082, 'AB': 744,
  'AK': 782, 'RI': 655, 'OY': 281, 'OG': 424, 'OS': 520,
  'ED': 350, 'DE': 430, 'EN': 550, 'EB': 380, 'CR': 220,
  'BY': 180, 'KD': 280, 'KT': 320, 'KW': 140, 'KO': 160,
  'NI': 75, 'NA': 95, 'PL': 155, 'BE': 175, 'TA': 55,
  'AD': 125, 'BO': 85, 'YO': 72, 'GO': 180, 'BA': 135,
  'JI': 260, 'KE': 125, 'SO': 220, 'ZA': 130, 'FC': 1100,
  'EK': 530, 'ON': 310,
}

export default function MapsPage() {
  const [selectedMetric, setSelectedMetric] = useState('population')
  const [selectedZone, setSelectedZone] = useState<string | null>(null)
  const [hoveredState, setHoveredState] = useState<string | null>(null)

  const filteredStates = selectedZone 
    ? getStatesByZone(selectedZone as any) 
    : nigeriaStates

  const getStateValue = (code: string): number => {
    if (selectedMetric === 'population') {
      const state = nigeriaStates.find(s => s.code === code)
      return state?.population || 0
    }
    return stateDensity[code] || 0
  }

  const maxValue = Math.max(...filteredStates.map(s => getStateValue(s.code)))
  const minValue = Math.min(...filteredStates.map(s => getStateValue(s.code)))

  const getColorIntensity = (value: number): string => {
    const normalized = (value - minValue) / (maxValue - minValue)
    const intensity = Math.round(normalized * 100)
    return `rgba(0, 135, 81, ${0.15 + normalized * 0.7})`
  }

  const hoveredStateData = hoveredState 
    ? nigeriaStates.find(s => s.code === hoveredState)
    : null

  return (
    <>
      <Head>
        <title>Maps | Nigeria Data Atlas</title>
        <meta
          name="description"
          content="Interactive maps showing Nigerian data by state and local government area."
        />
      </Head>
      
      {/* Header */}
      <section className="bg-gradient-to-b from-neutral-50 to-white py-12 lg:py-20">
        <div className="container-wide">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-brand-green mb-2 tracking-wide uppercase">
              Geographic Data
            </p>
            <h1 className="text-4xl md:text-5xl font-bold text-neutral-900 tracking-tight mb-4">
              Nigeria Maps
            </h1>
            <p className="text-xl text-neutral-500">
              Explore data across Nigeria's 36 states and FCT. 
              Toggle between metrics and filter by geopolitical zone.
            </p>
          </div>
        </div>
      </section>
      
      {/* Controls */}
      <section className="border-b border-neutral-100 bg-white sticky top-16 lg:top-20 z-30">
        <div className="container-wide py-4">
          <div className="flex flex-wrap items-center gap-4">
            {/* Metric Toggle */}
            <div className="flex items-center gap-2 bg-neutral-100 rounded-lg p-1">
              {metrics.map((metric) => (
                <button
                  key={metric.id}
                  onClick={() => setSelectedMetric(metric.id)}
                  className={cn(
                    'px-4 py-2 text-sm font-medium rounded-md transition-colors',
                    selectedMetric === metric.id
                      ? 'bg-white shadow-sm text-neutral-900'
                      : 'text-neutral-500 hover:text-neutral-700'
                  )}
                >
                  {metric.name}
                </button>
              ))}
            </div>
            
            {/* Zone Filter */}
            <select
              value={selectedZone || ''}
              onChange={(e) => setSelectedZone(e.target.value || null)}
              className="px-4 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green bg-white text-sm"
            >
              <option value="">All Zones</option>
              {geopoliticalZones.map((zone) => (
                <option key={zone} value={zone}>{zone}</option>
              ))}
            </select>
          </div>
        </div>
      </section>
      
      {/* Map Content */}
      <section className="py-12 lg:py-16">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* State List (Interactive Legend) */}
            <div className="lg:col-span-1">
              <div className="card-base p-6 sticky top-40">
                <h3 className="font-semibold text-lg text-neutral-900 mb-4">
                  {selectedMetric === 'population' ? 'Population' : 'Density'} by State
                </h3>
                
                {/* Legend */}
                <div className="flex items-center gap-2 mb-6 pb-4 border-b border-neutral-100">
                  <span className="text-xs text-neutral-500">Low</span>
                  <div className="flex-1 h-2 rounded-full bg-gradient-to-r from-brand-green/20 to-brand-green" />
                  <span className="text-xs text-neutral-500">High</span>
                </div>
                
                {/* Hovered State Info */}
                {hoveredStateData && (
                  <div className="mb-6 p-4 bg-brand-mint rounded-lg">
                    <p className="font-semibold text-neutral-900">{hoveredStateData.name}</p>
                    <p className="text-sm text-neutral-600">Capital: {hoveredStateData.capital}</p>
                    <p className="text-sm text-neutral-600">Zone: {hoveredStateData.zone}</p>
                    <p className="text-2xl font-bold text-brand-green mt-2">
                      {selectedMetric === 'population'
                        ? formatCompactNumber(hoveredStateData.population || 0)
                        : stateDensity[hoveredStateData.code]?.toLocaleString() + '/km²'
                      }
                    </p>
                  </div>
                )}
                
                {/* State List */}
                <div className="max-h-96 overflow-y-auto space-y-1">
                  {filteredStates
                    .sort((a, b) => getStateValue(b.code) - getStateValue(a.code))
                    .map((state, index) => {
                      const value = getStateValue(state.code)
                      return (
                        <div
                          key={state.code}
                          className={cn(
                            'flex items-center justify-between p-2 rounded-lg cursor-pointer transition-colors',
                            hoveredState === state.code ? 'bg-brand-mint' : 'hover:bg-neutral-50'
                          )}
                          onMouseEnter={() => setHoveredState(state.code)}
                          onMouseLeave={() => setHoveredState(null)}
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-xs font-medium text-neutral-400 w-6">
                              {index + 1}
                            </span>
                            <div
                              className="w-3 h-3 rounded-full"
                              style={{ backgroundColor: getColorIntensity(value) }}
                            />
                            <span className="text-sm text-neutral-700">{state.name}</span>
                          </div>
                          <span className="text-sm font-medium text-neutral-900">
                            {selectedMetric === 'population'
                              ? formatCompactNumber(value)
                              : value.toLocaleString()
                            }
                          </span>
                        </div>
                      )
                    })
                  }
                </div>
              </div>
            </div>
            
            {/* Map Visualization Placeholder */}
            <div className="lg:col-span-2">
              <div className="card-base p-8 min-h-[500px] flex flex-col items-center justify-center">
                <div className="text-center max-w-md">
                  <div className="w-20 h-20 rounded-2xl bg-brand-mint flex items-center justify-center mx-auto mb-6">
                    <svg
                      viewBox="0 0 100 100"
                      className="w-10 h-10 text-brand-green"
                      fill="currentColor"
                    >
                      <path d="M50 5C25.2 5 5 25.2 5 50s20.2 45 45 45 45-20.2 45-45S74.8 5 50 5zm0 80c-19.3 0-35-15.7-35-35s15.7-35 35-35 35 15.7 35 35-15.7 35-35 35z" />
                      <circle cx="35" cy="40" r="5" />
                      <circle cx="65" cy="40" r="5" />
                      <circle cx="50" cy="60" r="8" />
                      <circle cx="30" cy="65" r="4" />
                      <circle cx="70" cy="65" r="4" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-neutral-900 mb-2">
                    Interactive Map Coming Soon
                  </h3>
                  <p className="text-neutral-500 mb-6">
                    We're building an interactive choropleth map of Nigeria 
                    with detailed state and LGA data. For now, explore the 
                    state rankings on the left.
                  </p>
                  
                  {/* Simple visual representation */}
                  <div className="grid grid-cols-6 gap-1 max-w-xs mx-auto">
                    {filteredStates.slice(0, 36).map((state) => (
                      <div
                        key={state.code}
                        className={cn(
                          'w-8 h-8 rounded transition-all duration-200 cursor-pointer',
                          hoveredState === state.code ? 'scale-110 ring-2 ring-brand-green' : ''
                        )}
                        style={{ backgroundColor: getColorIntensity(getStateValue(state.code)) }}
                        onMouseEnter={() => setHoveredState(state.code)}
                        onMouseLeave={() => setHoveredState(null)}
                        title={state.name}
                      />
                    ))}
                  </div>
                  <p className="text-xs text-neutral-400 mt-4">
                    Hover over squares to see state data
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
