import { ReactNode, useRef } from 'react'
import { Download, Share2, Info, ExternalLink } from 'lucide-react'
import { cn } from '@/lib/utils'
import { DataSource } from '@/types'

interface ChartWrapperProps {
  title: string
  subtitle?: string
  source: DataSource
  children: ReactNode
  className?: string
  onDownload?: () => void
  onShare?: () => void
}

export function ChartWrapper({
  title,
  subtitle,
  source,
  children,
  className,
  onDownload,
  onShare,
}: ChartWrapperProps) {
  const chartRef = useRef<HTMLDivElement>(null)

  const handleDownload = async () => {
    if (onDownload) {
      onDownload()
      return
    }
    // Default download behavior - would use html-to-image in production
    console.log('Download chart:', title)
  }

  const handleShare = () => {
    if (onShare) {
      onShare()
      return
    }
    // Default share behavior
    if (navigator.share) {
      navigator.share({
        title: title,
        text: subtitle,
        url: window.location.href,
      })
    } else {
      navigator.clipboard.writeText(window.location.href)
    }
  }

  return (
    <div className={cn('card-base overflow-hidden', className)}>
      {/* Header */}
      <div className="p-6 pb-4 border-b border-neutral-100">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-lg text-neutral-900">{title}</h3>
            {subtitle && (
              <p className="text-sm text-neutral-500 mt-1">{subtitle}</p>
            )}
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={handleShare}
              className="p-2 rounded-lg text-neutral-400 hover:text-neutral-600 hover:bg-neutral-100 transition-colors"
              title="Share"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <button
              onClick={handleDownload}
              className="p-2 rounded-lg text-neutral-400 hover:text-neutral-600 hover:bg-neutral-100 transition-colors"
              title="Download"
            >
              <Download className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
      
      {/* Chart Content */}
      <div ref={chartRef} className="p-6">
        {children}
      </div>
      
      {/* Footer - Source */}
      <div className="px-6 py-4 bg-neutral-50 border-t border-neutral-100">
        <div className="flex items-center justify-between gap-4 text-xs text-neutral-500">
          <div className="flex items-center gap-2">
            <Info className="w-3.5 h-3.5" />
            <span>
              Source: {source.name} ({source.year})
              {source.coverage && ` • ${source.coverage}`}
            </span>
          </div>
          {source.url && (
            <a
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 hover:text-brand-green transition-colors"
            >
              View source
              <ExternalLink className="w-3 h-3" />
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
