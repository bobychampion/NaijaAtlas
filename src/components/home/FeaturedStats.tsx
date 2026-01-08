import { StatCard } from '@/components/ui/StatCard'

const featuredStats = [
  {
    label: 'Population',
    value: '223.8M',
    subtitle: 'Largest in Africa',
    change: { value: 2.4, direction: 'up' as const, period: 'YoY' },
    source: 'NBS 2023',
  },
  {
    label: 'GDP',
    value: '$363B',
    subtitle: 'Nominal USD',
    change: { value: 2.9, direction: 'up' as const, period: 'YoY' },
    source: 'World Bank 2023',
  },
  {
    label: 'Inflation Rate',
    value: '34.2%',
    subtitle: 'Consumer Price Index',
    change: { value: 4.3, direction: 'up' as const, period: 'MoM' },
    source: 'NBS Jun 2024',
  },
  {
    label: 'Internet Users',
    value: '122M',
    subtitle: '55% penetration',
    change: { value: 8.2, direction: 'up' as const, period: 'YoY' },
    source: 'NCC 2024',
  },
]

export function FeaturedStats() {
  return (
    <section className="section-padding bg-white">
      <div className="container-wide">
        <div className="text-center mb-12">
          <p className="text-sm font-medium text-brand-green mb-2 tracking-wide uppercase">
            Nigeria at a Glance
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 tracking-tight">
            Key indicators that tell the story
          </h2>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredStats.map((stat) => (
            <StatCard
              key={stat.label}
              label={stat.label}
              value={stat.value}
              subtitle={stat.subtitle}
              change={stat.change}
              source={stat.source}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
