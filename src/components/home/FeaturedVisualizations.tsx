import { SectionHeader } from '@/components/ui/SectionHeader'
import { AreaChart } from '@/components/visualizations/AreaChart'
import { BarChart } from '@/components/visualizations/BarChart'
import { DonutChart } from '@/components/visualizations/DonutChart'
import { populationByYear, populationByZone } from '@/data/mock/population'
import { averageRentByState } from '@/data/mock/housing'

export function FeaturedVisualizations() {
  const populationChartData = populationByYear.map(d => ({
    year: d.year.toString(),
    population: d.population,
  }))

  const rentChartData = averageRentByState.slice(0, 6).map(d => ({
    name: d.state,
    value: d.rent,
  }))

  const zoneChartData = populationByZone.map(d => ({
    name: d.zone,
    value: d.population,
  }))

  return (
    <section className="section-padding bg-white">
      <div className="container-wide">
        <SectionHeader
          eyebrow="Featured Insights"
          title="Data that tells a story"
          description="Explore some of our most compelling visualizations."
          linkText="See all visualizations"
          linkHref="/explore"
        />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Population Growth */}
          <AreaChart
            title="Nigeria's Population Growth"
            subtitle="From 45 million in 1960 to over 220 million today"
            source={{ name: 'World Bank', year: 2023 }}
            data={populationChartData}
            dataKey="population"
            xAxisKey="year"
            color="#008751"
          />
          
          {/* Population by Zone */}
          <DonutChart
            title="Population by Geopolitical Zone"
            subtitle="Distribution across Nigeria's six zones"
            source={{ name: 'NBS', year: 2023 }}
            data={zoneChartData}
            colors={['#2563EB', '#059669', '#D97706', '#7C3AED', '#DC2626', '#0891B2']}
          />
          
          {/* Rent by State */}
          <div className="lg:col-span-2">
            <BarChart
              title="Average Annual Rent by State"
              subtitle="2-bedroom apartment in urban areas (₦)"
              source={{ name: 'Nigeria Property Centre', year: 2024 }}
              data={rentChartData}
              color="#D97706"
              formatValue={(v) => `₦${(v / 1000000).toFixed(1)}M`}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
