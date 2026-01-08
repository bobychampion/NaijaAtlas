import Link from 'next/link'
import { ArrowRight, BookOpen, Download, Share2 } from 'lucide-react'

export function CallToAction() {
  return (
    <section className="section-padding bg-neutral-900 text-white">
      <div className="container-wide">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-6 text-balance">
            Data should be seen, not just stored
          </h2>
          <p className="text-xl text-neutral-400 mb-8">
            Join thousands of researchers, journalists, and curious minds 
            who use Nigeria Data Atlas to understand their country better.
          </p>
          <Link
            href="/explore"
            className="inline-flex items-center gap-2 px-8 py-4 text-lg font-medium bg-brand-green text-white rounded-lg hover:bg-brand-forest transition-colors"
          >
            Start Exploring
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
        
        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-neutral-800/50 border border-neutral-700">
            <div className="w-12 h-12 rounded-xl bg-brand-green/20 flex items-center justify-center mb-4">
              <BookOpen className="w-6 h-6 text-brand-green" />
            </div>
            <h3 className="font-semibold text-lg mb-2">For Researchers</h3>
            <p className="text-neutral-400 text-sm leading-relaxed">
              Access reliable data visualizations for your academic work, 
              reports, and publications.
            </p>
          </div>
          
          <div className="p-6 rounded-2xl bg-neutral-800/50 border border-neutral-700">
            <div className="w-12 h-12 rounded-xl bg-brand-green/20 flex items-center justify-center mb-4">
              <Share2 className="w-6 h-6 text-brand-green" />
            </div>
            <h3 className="font-semibold text-lg mb-2">For Journalists</h3>
            <p className="text-neutral-400 text-sm leading-relaxed">
              Embed charts, share insights, and support your stories 
              with credible data visualizations.
            </p>
          </div>
          
          <div className="p-6 rounded-2xl bg-neutral-800/50 border border-neutral-700">
            <div className="w-12 h-12 rounded-xl bg-brand-green/20 flex items-center justify-center mb-4">
              <Download className="w-6 h-6 text-brand-green" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Free Downloads</h3>
            <p className="text-neutral-400 text-sm leading-relaxed">
              Download charts as images or export underlying data 
              in CSV format for your own analysis.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
