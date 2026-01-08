import Head from 'next/head'
import Link from 'next/link'
import { Target, Eye, Heart, Users, BookOpen, Code } from 'lucide-react'

export default function AboutPage() {
  return (
    <>
      <Head>
        <title>About | Nigeria Data Atlas</title>
        <meta
          name="description"
          content="Learn about Nigeria Data Atlas - our mission to make Nigerian data beautiful, accessible, and meaningful."
        />
      </Head>
      
      {/* Hero */}
      <section className="bg-gradient-to-b from-neutral-50 to-white py-16 lg:py-24">
        <div className="container-narrow text-center">
          <p className="text-sm font-medium text-brand-green mb-2 tracking-wide uppercase">
            About Us
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-neutral-900 tracking-tight mb-6 text-balance">
            Making Nigerian data beautiful
          </h1>
          <p className="text-xl text-neutral-500 max-w-2xl mx-auto">
            We believe data should be seen, not just stored. Nigeria Data Atlas 
            transforms complex datasets into clear, compelling visualizations.
          </p>
        </div>
      </section>
      
      {/* Mission */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 tracking-tight mb-6">
                Why we built this
              </h2>
              <div className="space-y-4 text-lg text-neutral-600 leading-relaxed">
                <p>
                  Nigeria has data. What it lacks is <strong>data presentation 
                  people enjoy looking at</strong>.
                </p>
                <p>
                  Most existing platforms are dense, bureaucratic, PDF-heavy, 
                  and hostile to non-experts. We wanted to flip the script.
                </p>
                <p>
                  Nigeria Data Atlas is visual-first, narrative-driven, and 
                  designed to be <em>explored, not endured</em>.
                </p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="card-base p-6">
                <Target className="w-8 h-8 text-brand-green mb-4" />
                <h3 className="font-semibold text-neutral-900 mb-2">Our Mission</h3>
                <p className="text-sm text-neutral-500">
                  Make Nigerian data emotionally legible for everyone.
                </p>
              </div>
              <div className="card-base p-6">
                <Eye className="w-8 h-8 text-brand-green mb-4" />
                <h3 className="font-semibold text-neutral-900 mb-2">Our Vision</h3>
                <p className="text-sm text-neutral-500">
                  A Nigeria where data drives better decisions.
                </p>
              </div>
              <div className="card-base p-6">
                <Heart className="w-8 h-8 text-brand-green mb-4" />
                <h3 className="font-semibold text-neutral-900 mb-2">Our Values</h3>
                <p className="text-sm text-neutral-500">
                  Clarity, credibility, and accessibility above all.
                </p>
              </div>
              <div className="card-base p-6">
                <Users className="w-8 h-8 text-brand-green mb-4" />
                <h3 className="font-semibold text-neutral-900 mb-2">Our Users</h3>
                <p className="text-sm text-neutral-500">
                  Students, journalists, researchers, and curious minds.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Design Principles */}
      <section className="py-16 lg:py-24 bg-neutral-50">
        <div className="container-wide">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 tracking-tight mb-4">
              Our design principles
            </h2>
            <p className="text-lg text-neutral-500 max-w-2xl mx-auto">
              Every visualization we create follows these core principles.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                number: '01',
                title: 'Clarity over cleverness',
                description: 'If a visualization needs explaining, it has failed. We choose simple over impressive.',
              },
              {
                number: '02',
                title: 'Whitespace is a feature',
                description: 'We give data room to breathe. Dense dashboards overwhelm; clean layouts invite exploration.',
              },
              {
                number: '03',
                title: 'Typography carries authority',
                description: 'Strong type hierarchies guide the eye and establish credibility at first glance.',
              },
              {
                number: '04',
                title: 'Color supports meaning',
                description: 'Colors are intentional, not decorative. Red means danger, green means growth.',
              },
              {
                number: '05',
                title: 'Motion is purposeful',
                description: 'Animations guide attention and reveal relationships, never distract.',
              },
              {
                number: '06',
                title: 'Sources are visible',
                description: 'Every number has a source. Transparency builds trust.',
              },
            ].map((principle) => (
              <div key={principle.number} className="group">
                <span className="text-5xl font-bold text-neutral-200 group-hover:text-brand-green/30 transition-colors">
                  {principle.number}
                </span>
                <h3 className="font-semibold text-lg text-neutral-900 mt-2 mb-2">
                  {principle.title}
                </h3>
                <p className="text-neutral-500 text-sm leading-relaxed">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Who it's for */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container-wide">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 tracking-tight mb-4">
              Built for everyone
            </h2>
            <p className="text-lg text-neutral-500 max-w-2xl mx-auto">
              Whether you're writing a thesis, a news story, or just curious 
              about your country—this is for you.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: BookOpen,
                title: 'Students & Researchers',
                description: 'Quick insights, downloadable charts, and credible data for academic work.',
              },
              {
                icon: Users,
                title: 'Journalists & Media',
                description: 'Visual data to support stories, embed charts, and inform audiences.',
              },
              {
                icon: Target,
                title: 'Founders & Analysts',
                description: 'Macro and regional signals for business decisions and market research.',
              },
              {
                icon: Heart,
                title: 'Curious Nigerians',
                description: 'A better way to understand the country you call home.',
              },
            ].map((user) => (
              <div key={user.title} className="card-base p-6 text-center">
                <div className="w-12 h-12 rounded-xl bg-brand-mint flex items-center justify-center mx-auto mb-4">
                  <user.icon className="w-6 h-6 text-brand-green" />
                </div>
                <h3 className="font-semibold text-neutral-900 mb-2">{user.title}</h3>
                <p className="text-sm text-neutral-500">{user.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA */}
      <section className="py-16 lg:py-24 bg-neutral-900 text-white">
        <div className="container-narrow text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">
            Ready to explore?
          </h2>
          <p className="text-lg text-neutral-400 mb-8 max-w-xl mx-auto">
            Start discovering Nigerian data in a whole new way.
          </p>
          <Link
            href="/explore"
            className="inline-flex items-center gap-2 px-8 py-4 text-lg font-medium bg-brand-green text-white rounded-lg hover:bg-brand-forest transition-colors"
          >
            Explore Nigeria
          </Link>
        </div>
      </section>
    </>
  )
}
