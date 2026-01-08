import { GetStaticPaths, GetStaticProps } from 'next'
import Head from 'next/head'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { dataCategories, getCategoryBySlug } from '@/data/categories'
import { DataCategory } from '@/types'
import { BarChart } from '@/components/visualizations/BarChart'
import { LineChart } from '@/components/visualizations/LineChart'
import { AreaChart } from '@/components/visualizations/AreaChart'
import { DonutChart } from '@/components/visualizations/DonutChart'
import { RankedList } from '@/components/visualizations/RankedList'
import { IndexCard } from '@/components/visualizations/IndexCard'
import { StatCard } from '@/components/ui/StatCard'

// Import mock data
import { populationByYear, populationByZone, populationDensityByState, ageDistribution, urbanRuralSplit } from '@/data/mock/population'
import { averageRentByState, rentTrends, housingAffordabilityIndex, homeOwnershipByZone, housingTypes } from '@/data/mock/housing'
import { gdpByYear, inflationByMonth, sectorContribution, unemploymentRate, costOfLivingIndex, exchangeRateTrend } from '@/data/mock/economy'

interface CategoryPageProps {
  category: DataCategory
}

export default function CategoryPage({ category }: CategoryPageProps) {
  const renderCategoryContent = () => {
    switch (category.slug) {
      case 'population':
        return <PopulationContent />
      case 'housing':
        return <HousingContent />
      case 'economy':
        return <EconomyContent />
      default:
        return <PlaceholderContent category={category} />
    }
  }

  return (
    <>
      <Head>
        <title>{category.name} | Nigeria Data Atlas</title>
        <meta name="description" content={category.description} />
      </Head>
      
      {/* Header */}
      <section className="bg-gradient-to-b from-neutral-50 to-white py-12 lg:py-20">
        <div className="container-wide">
          <Link
            href="/categories"
            className="inline-flex items-center gap-2 text-sm text-neutral-500 hover:text-brand-green mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            All Categories
          </Link>
          
          <div className="flex items-start gap-6">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center shrink-0"
              style={{ backgroundColor: `${category.color}15` }}
            >
              <div
                className="w-8 h-8 rounded-lg"
                style={{ backgroundColor: category.color }}
              />
            </div>
            
            <div>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-neutral-900 tracking-tight mb-3">
                {category.name}
              </h1>
              <p className="text-lg text-neutral-500 max-w-2xl">
                {category.description}
              </p>
              <p className="text-sm text-neutral-400 mt-4">
                {category.visualizationCount} visualizations available
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Content */}
      <section className="py-12 lg:py-16">
        <div className="container-wide">
          {renderCategoryContent()}
        </div>
      </section>
    </>
  )
}

// Population Category Content
function PopulationContent() {
  const populationData = populationByYear.map(d => ({
    year: d.year.toString(),
    population: d.population,
  }))

  const zoneData = populationByZone.map(d => ({
    name: d.zone,
    value: d.population,
  }))

  const densityData = populationDensityByState.map(d => ({
    name: d.state,
    value: d.density,
  }))

  const urbanRuralData = urbanRuralSplit.map(d => ({
    name: d.type,
    value: d.population,
  }))

  return (
    <div className="space-y-12">
      {/* Key Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          label="Total Population"
          value="223.8M"
          subtitle="2023 estimate"
          change={{ value: 2.4, direction: 'up', period: 'YoY' }}
          source="NBS 2023"
        />
        <StatCard
          label="Growth Rate"
          value="2.4%"
          subtitle="Annual"
          source="World Bank"
        />
        <StatCard
          label="Urban Population"
          value="50.1%"
          subtitle="112.1M people"
          change={{ value: 1.2, direction: 'up', period: 'since 2020' }}
          source="UN Data"
        />
        <StatCard
          label="Median Age"
          value="18.1"
          subtitle="Years"
          source="CIA Factbook"
        />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AreaChart
          title="Population Growth (1960-2023)"
          subtitle="Nigeria's population has grown 5x in 60 years"
          source={{ name: 'World Bank', year: 2023 }}
          data={populationData}
          dataKey="population"
          xAxisKey="year"
          color="#008751"
        />
        
        <DonutChart
          title="Population by Zone"
          subtitle="North West has the highest population share"
          source={{ name: 'NBS', year: 2023 }}
          data={zoneData}
          colors={['#2563EB', '#059669', '#D97706', '#7C3AED', '#DC2626', '#0891B2']}
        />
        
        <BarChart
          title="Population Density by State"
          subtitle="People per square kilometer"
          source={{ name: 'NBS', year: 2023 }}
          data={densityData}
          color="#2563EB"
          horizontal
        />
        
        <DonutChart
          title="Urban vs Rural Population"
          subtitle="Nigeria crossed the 50% urban threshold in 2022"
          source={{ name: 'UN Population Division', year: 2023 }}
          data={urbanRuralData}
          colors={['#008751', '#D4D4D4']}
        />
      </div>
    </div>
  )
}

// Housing Category Content
function HousingContent() {
  const rentData = averageRentByState.map(d => ({
    name: d.state,
    value: d.rent,
    change: d.change,
  }))

  const rentTrendData = rentTrends.map(d => ({
    year: d.year.toString(),
    lagos: d.lagos,
    abuja: d.abuja,
    portHarcourt: d.portHarcourt,
  }))

  const affordabilityData = housingAffordabilityIndex.map((d, i) => ({
    rank: i + 1,
    name: d.state,
    value: d.index,
    formattedValue: d.index.toFixed(1),
    metadata: d.rating,
  }))

  const housingTypeData = housingTypes.map(d => ({
    name: d.type,
    value: d.percentage,
  }))

  return (
    <div className="space-y-12">
      {/* Key Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          label="Avg. Rent (Lagos)"
          value="₦2.5M"
          subtitle="2-bedroom annually"
          change={{ value: 15.2, direction: 'up', period: 'YoY' }}
          source="NPC 2024"
        />
        <StatCard
          label="Housing Deficit"
          value="28M"
          subtitle="Units needed"
          source="FG Report"
        />
        <StatCard
          label="Home Ownership"
          value="25%"
          subtitle="National average"
          source="NBS"
        />
        <StatCard
          label="Rental Growth"
          value="+12.5%"
          subtitle="Average YoY increase"
          change={{ value: 3.2, direction: 'up', period: 'vs 2022' }}
          source="NPC 2024"
        />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <BarChart
          title="Average Annual Rent by State"
          subtitle="2-bedroom apartment in urban areas"
          source={{ name: 'Nigeria Property Centre', year: 2024 }}
          data={rentData}
          color="#D97706"
          formatValue={(v) => `₦${(v / 1000000).toFixed(1)}M`}
        />
        
        <LineChart
          title="Rent Trends (2018-2023)"
          subtitle="Annual rent for 2-bedroom apartments"
          source={{ name: 'Nigeria Property Centre', year: 2024 }}
          data={rentTrendData}
          xAxisKey="year"
          lines={[
            { dataKey: 'lagos', name: 'Lagos', color: '#2563EB' },
            { dataKey: 'abuja', name: 'Abuja', color: '#059669' },
            { dataKey: 'portHarcourt', name: 'Port Harcourt', color: '#D97706' },
          ]}
          formatValue={(v) => `₦${(v / 1000000).toFixed(1)}M`}
        />
        
        <RankedList
          title="Housing Affordability Index"
          subtitle="Higher index = less affordable (rent-to-income ratio)"
          source={{ name: 'Property Analysis', year: 2024 }}
          data={affordabilityData}
          color="#DC2626"
        />
        
        <DonutChart
          title="Housing Types Distribution"
          subtitle="What Nigerians live in"
          source={{ name: 'NBS Housing Survey', year: 2023 }}
          data={housingTypeData}
        />
      </div>

      {/* Index Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <IndexCard
          title="Lagos Affordability"
          value={12}
          maxValue={20}
          description="Very low affordability. Average household needs 12+ years of income for a home."
          rating="Very Low"
          change={{ value: 2, direction: 'down', period: 'from 2022' }}
          source="Property Analysis 2024"
          color="#DC2626"
        />
        <IndexCard
          title="Abuja Affordability"
          value={11}
          maxValue={20}
          description="Low affordability. Capital city faces similar challenges to Lagos."
          rating="Very Low"
          source="Property Analysis 2024"
          color="#D97706"
        />
        <IndexCard
          title="Kano Affordability"
          value={4}
          maxValue={20}
          description="Good affordability. Northern cities remain more accessible."
          rating="Good"
          source="Property Analysis 2024"
          color="#059669"
        />
      </div>
    </div>
  )
}

// Economy Category Content
function EconomyContent() {
  const gdpData = gdpByYear.map(d => ({
    year: d.year.toString(),
    gdp: d.gdp,
    growth: d.growth,
  }))

  const inflationData = inflationByMonth.map(d => ({
    month: d.month,
    rate: d.rate,
  }))

  const sectorData = sectorContribution.map(d => ({
    name: d.sector,
    value: d.contribution,
    color: d.color,
  }))

  const unemploymentData = unemploymentRate.map(d => ({
    year: d.year.toString(),
    rate: d.rate,
  }))

  const exchangeData = exchangeRateTrend.map(d => ({
    month: d.month,
    official: d.official,
    parallel: d.parallel,
  }))

  return (
    <div className="space-y-12">
      {/* Key Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          label="GDP (Nominal)"
          value="$363B"
          subtitle="2023 USD"
          change={{ value: 2.9, direction: 'up', period: 'growth' }}
          source="World Bank"
        />
        <StatCard
          label="Inflation Rate"
          value="34.2%"
          subtitle="June 2024"
          change={{ value: 4.3, direction: 'up', period: 'MoM' }}
          source="NBS"
        />
        <StatCard
          label="Unemployment"
          value="33.3%"
          subtitle="Q4 2023"
          source="NBS"
        />
        <StatCard
          label="Exchange Rate"
          value="₦1,500/$"
          subtitle="Parallel market"
          source="Market Rate"
        />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <LineChart
          title="GDP Growth (2015-2023)"
          subtitle="Nominal GDP in billions USD"
          source={{ name: 'World Bank', year: 2023 }}
          data={gdpData}
          xAxisKey="year"
          lines={[
            { dataKey: 'gdp', name: 'GDP (Billion USD)', color: '#2563EB' },
          ]}
          formatValue={(v) => `$${v}B`}
        />
        
        <DonutChart
          title="GDP by Sector"
          subtitle="Services dominate the economy"
          source={{ name: 'NBS', year: 2023 }}
          data={sectorData}
        />
        
        <AreaChart
          title="Inflation Trend (2024)"
          subtitle="Consumer Price Index (CPI) year-on-year"
          source={{ name: 'NBS', year: 2024 }}
          data={inflationData}
          dataKey="rate"
          xAxisKey="month"
          color="#DC2626"
          formatValue={(v) => `${v}%`}
        />
        
        <LineChart
          title="Exchange Rate Trend"
          subtitle="NGN per USD (Official vs Parallel)"
          source={{ name: 'CBN/Market', year: 2024 }}
          data={exchangeData}
          xAxisKey="month"
          lines={[
            { dataKey: 'official', name: 'Official Rate', color: '#2563EB' },
            { dataKey: 'parallel', name: 'Parallel Rate', color: '#DC2626' },
          ]}
          formatValue={(v) => `₦${v}`}
        />
        
        <div className="lg:col-span-2">
          <AreaChart
            title="Unemployment Rate (2015-2023)"
            subtitle="Rising trend over the past decade"
            source={{ name: 'NBS', year: 2023 }}
            data={unemploymentData}
            dataKey="rate"
            xAxisKey="year"
            color="#7C3AED"
            formatValue={(v) => `${v}%`}
          />
        </div>
      </div>
    </div>
  )
}

// Placeholder for categories without specific content
function PlaceholderContent({ category }: { category: DataCategory }) {
  return (
    <div className="text-center py-16">
      <div
        className="w-20 h-20 rounded-2xl mx-auto mb-6 flex items-center justify-center"
        style={{ backgroundColor: `${category.color}15` }}
      >
        <div
          className="w-10 h-10 rounded-lg"
          style={{ backgroundColor: category.color }}
        />
      </div>
      <h2 className="text-2xl font-bold text-neutral-900 mb-4">
        Coming Soon
      </h2>
      <p className="text-neutral-500 max-w-md mx-auto">
        We're working on gathering and visualizing data for {category.name}. 
        Check back soon for insights and visualizations.
      </p>
    </div>
  )
}

export const getStaticPaths: GetStaticPaths = async () => {
  const paths = dataCategories.map((category) => ({
    params: { slug: category.slug },
  }))
  return { paths, fallback: false }
}

export const getStaticProps: GetStaticProps<CategoryPageProps> = async ({ params }) => {
  const slug = params?.slug as string
  const category = getCategoryBySlug(slug)
  
  if (!category) {
    return { notFound: true }
  }
  
  return { props: { category } }
}
