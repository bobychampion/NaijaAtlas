import Head from 'next/head'
import { ExternalLink, Database, FileText, Globe } from 'lucide-react'

const dataSources = [
  {
    name: 'National Bureau of Statistics (NBS)',
    description: 'Official statistics agency of Nigeria. Primary source for population, inflation, GDP, unemployment, and household surveys.',
    url: 'https://nigerianstat.gov.ng',
    datasets: ['Population Census', 'Consumer Price Index', 'Labor Force Survey', 'GDP Reports'],
    type: 'Government',
  },
  {
    name: 'World Bank',
    description: 'International financial institution providing economic data, development indicators, and country profiles.',
    url: 'https://data.worldbank.org/country/nigeria',
    datasets: ['World Development Indicators', 'Doing Business', 'Poverty Data'],
    type: 'International',
  },
  {
    name: 'Central Bank of Nigeria (CBN)',
    description: 'Monetary authority providing financial statistics, exchange rates, and banking sector data.',
    url: 'https://www.cbn.gov.ng',
    datasets: ['Statistical Bulletin', 'Exchange Rates', 'Financial Stability Reports'],
    type: 'Government',
  },
  {
    name: 'Nigerian Communications Commission (NCC)',
    description: 'Telecommunications regulator providing data on internet penetration, mobile subscribers, and digital infrastructure.',
    url: 'https://www.ncc.gov.ng',
    datasets: ['Industry Statistics', 'Subscriber Data', 'Internet Usage'],
    type: 'Government',
  },
  {
    name: 'UN Population Division',
    description: 'United Nations agency providing demographic data, population projections, and urbanization statistics.',
    url: 'https://population.un.org',
    datasets: ['World Population Prospects', 'World Urbanization Prospects'],
    type: 'International',
  },
  {
    name: 'Nigeria Property Centre',
    description: 'Real estate platform providing rental prices, property values, and housing market trends.',
    url: 'https://nigeriapropertycentre.com',
    datasets: ['Rental Prices', 'Property Listings', 'Market Reports'],
    type: 'Private',
  },
  {
    name: 'International Monetary Fund (IMF)',
    description: 'International organization providing macroeconomic data, fiscal indicators, and economic outlook.',
    url: 'https://www.imf.org/en/Countries/NGA',
    datasets: ['World Economic Outlook', 'Article IV Reports'],
    type: 'International',
  },
  {
    name: 'Nigeria Centre for Disease Control (NCDC)',
    description: 'National public health institute providing disease surveillance and health statistics.',
    url: 'https://ncdc.gov.ng',
    datasets: ['Disease Surveillance', 'Health Reports', 'COVID-19 Data'],
    type: 'Government',
  },
]

const typeColors: Record<string, string> = {
  Government: 'bg-blue-100 text-blue-700',
  International: 'bg-green-100 text-green-700',
  Private: 'bg-orange-100 text-orange-700',
}

export default function SourcesPage() {
  return (
    <>
      <Head>
        <title>Data Sources | Nigeria Data Atlas</title>
        <meta
          name="description"
          content="Explore the data sources behind Nigeria Data Atlas. We use official statistics, international databases, and credible private sources."
        />
      </Head>
      
      {/* Header */}
      <section className="bg-gradient-to-b from-neutral-50 to-white py-16 lg:py-24">
        <div className="container-wide">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-brand-green mb-2 tracking-wide uppercase">
              Transparency
            </p>
            <h1 className="text-4xl md:text-5xl font-bold text-neutral-900 tracking-tight mb-4">
              Data Sources
            </h1>
            <p className="text-xl text-neutral-500">
              Every visualization on Nigeria Data Atlas is backed by credible data. 
              Here are the sources we rely on.
            </p>
          </div>
        </div>
      </section>
      
      {/* Sources List */}
      <section className="py-12 lg:py-16">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {dataSources.map((source) => (
              <div key={source.name} className="card-base p-6">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-neutral-100 flex items-center justify-center">
                      {source.type === 'Government' && <Database className="w-5 h-5 text-neutral-600" />}
                      {source.type === 'International' && <Globe className="w-5 h-5 text-neutral-600" />}
                      {source.type === 'Private' && <FileText className="w-5 h-5 text-neutral-600" />}
                    </div>
                    <div>
                      <h3 className="font-semibold text-neutral-900">{source.name}</h3>
                      <span className={`inline-block text-xs font-medium px-2 py-0.5 rounded-full ${typeColors[source.type]}`}>
                        {source.type}
                      </span>
                    </div>
                  </div>
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg text-neutral-400 hover:text-brand-green hover:bg-neutral-100 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
                
                <p className="text-sm text-neutral-600 mb-4">
                  {source.description}
                </p>
                
                <div>
                  <p className="text-xs font-medium text-neutral-400 uppercase mb-2">
                    Key Datasets
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {source.datasets.map((dataset) => (
                      <span
                        key={dataset}
                        className="text-xs px-2 py-1 bg-neutral-100 text-neutral-600 rounded"
                      >
                        {dataset}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Methodology Note */}
      <section className="py-12 lg:py-16 bg-neutral-50">
        <div className="container-narrow">
          <div className="card-base p-8">
            <h2 className="text-2xl font-bold text-neutral-900 mb-4">
              Our Data Standards
            </h2>
            <div className="space-y-4 text-neutral-600">
              <p>
                We prioritize <strong>official government sources</strong> where available, 
                supplemented by reputable international organizations and carefully vetted 
                private data providers.
              </p>
              <p>
                Every visualization includes its data source, year of collection, and 
                coverage area. When data is estimated or projected, we clearly indicate this.
              </p>
              <p>
                We acknowledge that Nigerian data can be fragmented or outdated. Where official 
                sources are lacking, we use the most recent credible estimates and note any 
                limitations.
              </p>
              <p className="text-sm text-neutral-500 pt-4 border-t border-neutral-200">
                Have a correction or better data source? 
                <a href="mailto:data@nigeriadataatlas.com" className="text-brand-green hover:underline ml-1">
                  Let us know
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
