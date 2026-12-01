import { useScrollReveal } from '../hooks/useScrollReveal'
import Hero from '../components/Hero'
import HomeIntro from '../components/HomeIntro'
import FeaturedServices from '../components/FeaturedServices'
import SalonPhotoReel from '../components/SalonPhotoReel'
import HairColourShowcase from '../components/HairColourShowcase'
import HomeContactCTA from '../components/HomeContactCTA'
import './HomePage.css'

export default function HomePage() {
  useScrollReveal()

  return (
    <div className="home-page-root page-transition">
      {/* 1. Bottom-right Hero block over left-anchored portrait stage */}
      <Hero />

      {/* 2. Burgundy About narrative + horizontal interior reel + framed heritage quote */}
      <HomeIntro />
      <SalonPhotoReel />

      {/* 3. Peach Treatments 2-tab menu + 2-column hairline links + parallax strip */}
      <FeaturedServices />

      {/* 4. Deep Atelier Teal Formulations We Trust */}
      <HairColourShowcase hideVoucherCard={true} />

      {/* 5. Icy Mist Bridal Styling, Gift Vouchers & Appointment CTA */}
      <HomeContactCTA />
    </div>
  )
}
