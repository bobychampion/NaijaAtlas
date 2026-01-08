import Link from 'next/link'
import { useState } from 'react'
import { Menu, X, ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import { dataCategories } from '@/data/categories'

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'Explore Data', href: '/explore' },
  { name: 'Categories', href: '/categories', hasDropdown: true },
  { name: 'Maps', href: '/maps' },
  { name: 'About', href: '/about' },
  { name: 'Data Sources', href: '/sources' },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [categoriesOpen, setCategoriesOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-neutral-100">
      <nav className="container-wide" aria-label="Global">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-brand-green rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">NG</span>
            </div>
            <div className="hidden sm:block">
              <span className="font-semibold text-neutral-900">Nigeria</span>
              <span className="font-medium text-neutral-500 ml-1">Data Atlas</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex lg:items-center lg:gap-8">
            {navigation.map((item) => (
              <div key={item.name} className="relative">
                {item.hasDropdown ? (
                  <div
                    className="relative"
                    onMouseEnter={() => setCategoriesOpen(true)}
                    onMouseLeave={() => setCategoriesOpen(false)}
                  >
                    <button className="flex items-center gap-1 text-sm font-medium text-neutral-600 hover:text-brand-green transition-colors">
                      {item.name}
                      <ChevronDown className={cn('w-4 h-4 transition-transform', categoriesOpen && 'rotate-180')} />
                    </button>
                    
                    {categoriesOpen && (
                      <div className="absolute top-full left-0 pt-2">
                        <div className="bg-white rounded-xl shadow-xl border border-neutral-100 py-3 min-w-[280px]">
                          {dataCategories.slice(0, 8).map((category) => (
                            <Link
                              key={category.id}
                              href={`/categories/${category.slug}`}
                              className="flex items-center gap-3 px-4 py-2.5 hover:bg-neutral-50 transition-colors"
                            >
                              <div
                                className="w-2 h-2 rounded-full"
                                style={{ backgroundColor: category.color }}
                              />
                              <span className="text-sm text-neutral-700">{category.name}</span>
                            </Link>
                          ))}
                          <div className="border-t border-neutral-100 mt-2 pt-2 px-4">
                            <Link
                              href="/categories"
                              className="text-sm font-medium text-brand-green hover:text-brand-forest"
                            >
                              View all categories →
                            </Link>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    href={item.href}
                    className="text-sm font-medium text-neutral-600 hover:text-brand-green transition-colors"
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Link href="/explore" className="btn-primary">
              Explore Nigeria
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="lg:hidden p-2 text-neutral-600"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-neutral-100">
            <div className="flex flex-col gap-2">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="px-3 py-2 text-base font-medium text-neutral-700 hover:text-brand-green hover:bg-neutral-50 rounded-lg transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <Link
                href="/explore"
                className="btn-primary mt-4"
                onClick={() => setMobileMenuOpen(false)}
              >
                Explore Nigeria
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
