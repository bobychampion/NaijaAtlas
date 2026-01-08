import { DataCategory } from '@/types'

export const dataCategories: DataCategory[] = [
  {
    id: 'population',
    name: 'Population & Demographics',
    slug: 'population',
    description: 'Population counts, age distribution, growth rates, and demographic trends across Nigeria.',
    icon: 'Users',
    color: '#2563EB',
    visualizationCount: 12,
  },
  {
    id: 'health',
    name: 'Health & Birth Data',
    slug: 'health',
    description: 'Healthcare indicators, birth rates, mortality data, and health infrastructure statistics.',
    icon: 'Heart',
    color: '#DC2626',
    visualizationCount: 8,
  },
  {
    id: 'climate',
    name: 'Climate & Environment',
    slug: 'climate',
    description: 'Temperature trends, rainfall patterns, deforestation rates, and environmental indicators.',
    icon: 'Cloud',
    color: '#059669',
    visualizationCount: 10,
  },
  {
    id: 'agriculture',
    name: 'Agriculture & Soil',
    slug: 'agriculture',
    description: 'Crop yields, farming data, soil quality, and agricultural production statistics.',
    icon: 'Leaf',
    color: '#65A30D',
    visualizationCount: 9,
  },
  {
    id: 'housing',
    name: 'Housing & Rent',
    slug: 'housing',
    description: 'Rental prices, housing availability, property values, and urban development data.',
    icon: 'Home',
    color: '#D97706',
    visualizationCount: 7,
  },
  {
    id: 'transport',
    name: 'Transport & Mobility',
    slug: 'transport',
    description: 'Road networks, traffic data, public transportation, and mobility patterns.',
    icon: 'Car',
    color: '#7C3AED',
    visualizationCount: 6,
  },
  {
    id: 'economy',
    name: 'Economy & Cost of Living',
    slug: 'economy',
    description: 'GDP, inflation, employment rates, cost of living indices, and economic indicators.',
    icon: 'TrendingUp',
    color: '#0891B2',
    visualizationCount: 15,
  },
  {
    id: 'education',
    name: 'Education',
    slug: 'education',
    description: 'Literacy rates, school enrollment, educational institutions, and learning outcomes.',
    icon: 'GraduationCap',
    color: '#4F46E5',
    visualizationCount: 8,
  },
  {
    id: 'infrastructure',
    name: 'Infrastructure & Utilities',
    slug: 'infrastructure',
    description: 'Electricity access, water supply, internet connectivity, and infrastructure development.',
    icon: 'Zap',
    color: '#EAB308',
    visualizationCount: 11,
  },
  {
    id: 'digital',
    name: 'Digital & Technology',
    slug: 'digital',
    description: 'Internet penetration, mobile usage, tech startups, and digital economy metrics.',
    icon: 'Smartphone',
    color: '#EC4899',
    visualizationCount: 7,
  },
  {
    id: 'governance',
    name: 'Governance & Security',
    slug: 'governance',
    description: 'Government spending, security indices, electoral data, and governance metrics.',
    icon: 'Shield',
    color: '#6366F1',
    visualizationCount: 9,
  },
  {
    id: 'disaster',
    name: 'Disaster & Risk Data',
    slug: 'disaster',
    description: 'Flood zones, disaster history, risk assessments, and emergency response data.',
    icon: 'AlertTriangle',
    color: '#F97316',
    visualizationCount: 5,
  },
]

export function getCategoryBySlug(slug: string): DataCategory | undefined {
  return dataCategories.find(cat => cat.slug === slug)
}

export function getCategoryById(id: string): DataCategory | undefined {
  return dataCategories.find(cat => cat.id === id)
}
