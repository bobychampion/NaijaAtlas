import { useState } from 'react'
import Head from 'next/head'
import { Search, Filter, Grid, List } from 'lucide-react'
import { CategoryCard } from '@/components/ui/CategoryCard'
import { dataCategories } from '@/data/categories'
import { cn } from '@/lib/utils'

export default function ExplorePage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

  const filteredCategories = dataCategories.filter(category => {
    const matchesSearch = category.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      category.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = !selectedCategory || category.id === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <>
      <Head>
        <title>Explore Data | Nigeria Data Atlas</title>
        <meta
          name="description"
          content="Browse and explore Nigerian data visualizations across all categories."
        />
      </Head>
      
      {/* Header */}
      <section className="bg-gradient-to-b from-neutral-50 to-white py-12 lg:py-20">
        <div className="container-wide">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-brand-green mb-2 tracking-wide uppercase">
              Explore
            </p>
            <h1 className="text-4xl md:text-5xl font-bold text-neutral-900 tracking-tight mb-4">
              Discover Nigerian data
            </h1>
            <p className="text-xl text-neutral-500">
              Browse visualizations across all categories. Filter, search, 
              and find the data that matters to you.
            </p>
          </div>
        </div>
      </section>
      
      {/* Filters */}
      <section className="border-b border-neutral-100 sticky top-16 lg:top-20 bg-white z-30">
        <div className="container-wide py-4">
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
              <input
                type="text"
                placeholder="Search categories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green"
              />
            </div>
            
            {/* Category Filter */}
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-neutral-400" />
              <select
                value={selectedCategory || ''}
                onChange={(e) => setSelectedCategory(e.target.value || null)}
                className="px-3 py-2.5 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green bg-white"
              >
                <option value="">All Categories</option>
                {dataCategories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>
            
            {/* View Toggle */}
            <div className="flex items-center gap-1 bg-neutral-100 rounded-lg p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={cn(
                  'p-2 rounded-md transition-colors',
                  viewMode === 'grid' ? 'bg-white shadow-sm' : 'text-neutral-500 hover:text-neutral-700'
                )}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={cn(
                  'p-2 rounded-md transition-colors',
                  viewMode === 'list' ? 'bg-white shadow-sm' : 'text-neutral-500 hover:text-neutral-700'
                )}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
      
      {/* Results */}
      <section className="py-12 lg:py-16">
        <div className="container-wide">
          {/* Results Count */}
          <p className="text-sm text-neutral-500 mb-6">
            Showing {filteredCategories.length} of {dataCategories.length} categories
          </p>
          
          {/* Grid/List */}
          {viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCategories.map((category) => (
                <CategoryCard key={category.id} category={category} />
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {filteredCategories.map((category) => (
                <CategoryCard key={category.id} category={category} variant="compact" />
              ))}
            </div>
          )}
          
          {/* Empty State */}
          {filteredCategories.length === 0 && (
            <div className="text-center py-16">
              <p className="text-neutral-500">
                No categories match your search. Try adjusting your filters.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
