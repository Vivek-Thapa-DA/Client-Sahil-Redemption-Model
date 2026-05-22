import React from 'react'
import Header from '../components/Header'
import Hero from '../components/Hero'
import BrandCarousel from '../components/BrandCarousel'
import HowItWorks from '../components/HowItWorks'
import Stats from '../components/Stats'
import Testimonials from '../components/Testimonials'
import FAQ from '../components/FAQ'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <main>
      <Header />
      <section className="container py-16">
        <Hero />
        <div className="mt-12">
          <BrandCarousel />
        </div>
        <div className="mt-16">
          <HowItWorks />
        </div>
        <div className="mt-16">
          <Stats />
        </div>
        <div className="mt-16">
          <Testimonials />
        </div>
        <div className="mt-16">
          <FAQ />
        </div>
      </section>
      <Footer />
    </main>
  )
}
