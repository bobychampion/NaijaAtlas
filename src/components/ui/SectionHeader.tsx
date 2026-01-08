import Link from 'next/link'
import { cn } from '@/lib/utils'

interface SectionHeaderProps {
  eyebrow?: string
  title: string
  description?: string
  linkText?: string
  linkHref?: string
  align?: 'left' | 'center'
  className?: string
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  linkText,
  linkHref,
  align = 'left',
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        'mb-12',
        align === 'center' && 'text-center',
        className
      )}
    >
      {eyebrow && (
        <p className="text-sm font-medium text-brand-green mb-2 tracking-wide uppercase">
          {eyebrow}
        </p>
      )}
      
      <div className={cn(
        'flex flex-col gap-4',
        align === 'left' && 'md:flex-row md:items-end md:justify-between'
      )}>
        <div className={cn(align === 'center' && 'max-w-2xl mx-auto')}>
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 tracking-tight text-balance">
            {title}
          </h2>
          {description && (
            <p className="mt-3 text-lg text-neutral-500 text-balance max-w-2xl">
              {description}
            </p>
          )}
        </div>
        
        {linkText && linkHref && (
          <Link
            href={linkHref}
            className="inline-flex items-center text-brand-green font-medium hover:text-brand-forest transition-colors shrink-0"
          >
            {linkText}
            <span className="ml-1">→</span>
          </Link>
        )}
      </div>
    </div>
  )
}
