import { CategoryCard } from '@/components/ui/CategoryCard'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { dataCategories } from '@/data/categories'

export function CategoryShowcase() {
  const featuredCategories = dataCategories.slice(0, 6)

  return (
    <section className="section-padding bg-neutral-50">
      <div className="container-wide">
        <SectionHeader
          eyebrow="Data Categories"
          title="Explore by topic"
          description="From population to infrastructure, dive into the data that shapes Nigeria."
          linkText="View all categories"
          linkHref="/categories"
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredCategories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </div>
    </section>
  )
}
