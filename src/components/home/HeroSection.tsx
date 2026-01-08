import Link from 'next/link'
import { ArrowRight, BarChart3, Map, Download } from 'lucide-react'

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-neutral-50 via-white to-brand-mint/30">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <pattern id="hero-grid" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect x="0" y="0" width="100%" height="100%" fill="url(#hero-grid)" />
        </svg>
      </div>
      
      <div className="container-wide section-padding relative">
        <div className="max-w-4xl mx-auto text-center">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-neutral-100 mb-8">
            <span className="w-2 h-2 bg-brand-green rounded-full animate-pulse" />
            <span className="text-sm font-medium text-neutral-600">
              Explore 37 states • 774 LGAs • 200M+ people
            </span>
          </div>
          
          {/* Main Headline */}
          <h1 className="text-display-sm md:text-display-md lg:text-display-lg font-bold text-neutral-900 mb-6 text-balance">
            Nigeria, told through
            <span className="text-brand-green"> data</span>
          </h1>
          
          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-neutral-500 mb-10 max-w-2xl mx-auto text-balance leading-relaxed">
            Beautiful, intuitive visualizations that make Nigerian data 
            emotionally legible. Built for curiosity and clarity.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link
              href="/explore"
              className="btn-primary text-lg px-8 py-4 gap-2 w-full sm:w-auto"
            >
              Explore Nigeria
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/categories"
              className="btn-secondary text-lg px-8 py-4 w-full sm:w-auto"
            >
              Browse Categories
            </Link>
          </div>
          
          {/* Feature Pills */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow-sm border border-neutral-100">
              <BarChart3 className="w-4 h-4 text-brand-green" />
              <span className="text-sm text-neutral-600">100+ Visualizations</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow-sm border border-neutral-100">
              <Map className="w-4 h-4 text-brand-green" />
              <span className="text-sm text-neutral-600">Interactive Maps</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow-sm border border-neutral-100">
              <Download className="w-4 h-4 text-brand-green" />
              <span className="text-sm text-neutral-600">Free Downloads</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
    </section>
  )
}
