import Head from 'next/head'
import { CategoryCard } from '@/components/ui/CategoryCard'
import { dataCategories } from '@/data/categories'

export default function CategoriesPage() {
  return (
    <>
      <Head>
        <title>Data Categories | Nigeria Data Atlas</title>
        <meta
          name="description"
          content="Explore Nigerian data across 12 categories: population, health, economy, housing, education, and more."
        />
      </Head>
      
      {/* Header */}
      <section className="bg-gradient-to-b from-neutral-50 to-white py-16 lg:py-24">
        <div className="container-wide">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-brand-green mb-2 tracking-wide uppercase">
              Data Categories
            </p>
            <h1 className="text-4xl md:text-5xl font-bold text-neutral-900 tracking-tight mb-4">
              Explore by topic
            </h1>
            <p className="text-xl text-neutral-500">
              Nigeria's story, organized into meaningful themes. 
              Each category contains visualizations, insights, and downloadable data.
            </p>
          </div>
        </div>
      </section>
      
      {/* Categories Grid */}
      <section className="py-12 lg:py-16">
        <div className="container-wide">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {dataCategories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
