import Head from 'next/head'
import { HeroSection } from '@/components/home/HeroSection'
import { FeaturedStats } from '@/components/home/FeaturedStats'
import { CategoryShowcase } from '@/components/home/CategoryShowcase'
import { FeaturedVisualizations } from '@/components/home/FeaturedVisualizations'
import { CallToAction } from '@/components/home/CallToAction'

export default function HomePage() {
  return (
    <>
      <Head>
        <title>Nigeria Data Atlas | Nigeria, told through data</title>
        <meta
          name="description"
          content="Beautiful, intuitive visualizations that make Nigerian data emotionally legible. Explore population, economy, housing, health, and more."
        />
        <meta property="og:title" content="Nigeria Data Atlas" />
        <meta
          property="og:description"
          content="Nigeria, told through data. Beautiful visualizations for everyone."
        />
        <meta property="og:type" content="website" />
      </Head>
      
      <HeroSection />
      <FeaturedStats />
      <FeaturedVisualizations />
      <CategoryShowcase />
      <CallToAction />
    </>
  )
}
