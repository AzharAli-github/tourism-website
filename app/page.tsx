import Header from '@/components/Header'
import HeroSection from '@/components/sections/HeroSection'
import AdventuresSection from '@/components/sections/AdventuresSection'
import VehiclesSection from '@/components/sections/VehiclesSection'
import FeaturesSection from '@/components/sections/FeaturesSection'
import TestimonialsSection from '@/components/sections/TestimonialsSection'
import FAQSection from '@/components/sections/FAQSection'
import NewsletterSection from '@/components/sections/NewsletterSection'
import Footer from '@/components/sections/Footer'

export default function Home() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        <HeroSection />
        <AdventuresSection />
        <VehiclesSection />
        <FeaturesSection />
        <TestimonialsSection />
        <FAQSection />
        <NewsletterSection />
        <Footer />
      </main>
    </>
  )
}
