import Link from 'next/link'
import {
  Users,
  Heart,
  Cloud,
  Leaf,
  Home,
  Car,
  TrendingUp,
  GraduationCap,
  Zap,
  Smartphone,
  Shield,
  AlertTriangle,
  LucideIcon,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { DataCategory } from '@/types'

const iconMap: Record<string, LucideIcon> = {
  Users,
  Heart,
  Cloud,
  Leaf,
  Home,
  Car,
  TrendingUp,
  GraduationCap,
  Zap,
  Smartphone,
  Shield,
  AlertTriangle,
}

interface CategoryCardProps {
  category: DataCategory
  variant?: 'default' | 'compact'
  className?: string
}

export function CategoryCard({ category, variant = 'default', className }: CategoryCardProps) {
  const Icon = iconMap[category.icon] || Users

  if (variant === 'compact') {
    return (
      <Link
        href={`/categories/${category.slug}`}
        className={cn(
          'flex items-center gap-3 p-4 rounded-xl bg-neutral-50 hover:bg-neutral-100 transition-colors group',
          className
        )}
      >
        <div
          className="w-10 h-10 rounded-lg flex items-center justify-center"
          style={{ backgroundColor: `${category.color}15` }}
        >
          <Icon className="w-5 h-5" style={{ color: category.color }} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-medium text-neutral-900 truncate">{category.name}</p>
          <p className="text-sm text-neutral-500">{category.visualizationCount} visualizations</p>
        </div>
      </Link>
    )
  }

  return (
    <Link
      href={`/categories/${category.slug}`}
      className={cn(
        'group card-base p-6 hover:border-neutral-300 transition-all duration-300',
        className
      )}
    >
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
        style={{ backgroundColor: `${category.color}15` }}
      >
        <Icon className="w-6 h-6" style={{ color: category.color }} />
      </div>
      
      <h3 className="font-semibold text-lg text-neutral-900 mb-2 group-hover:text-brand-green transition-colors">
        {category.name}
      </h3>
      
      <p className="text-sm text-neutral-500 leading-relaxed mb-4 line-clamp-2">
        {category.description}
      </p>
      
      <div className="flex items-center justify-between">
        <span className="text-sm text-neutral-400">
          {category.visualizationCount} visualizations
        </span>
        <span
          className="text-sm font-medium group-hover:translate-x-1 transition-transform duration-300"
          style={{ color: category.color }}
        >
          Explore →
        </span>
      </div>
    </Link>
  )
}
