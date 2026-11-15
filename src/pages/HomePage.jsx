import { useScrollReveal } from '../hooks/useScrollReveal'
import Hero from '../components/Hero'
import HomeIntro from '../components/HomeIntro'
import FeaturedServices from '../components/FeaturedServices'
import SalonPhotoReel from '../components/SalonPhotoReel'
import HomeContactCTA from '../components/HomeContactCTA'
import './HomePage.css'

export default function HomePage() {
  useScrollReveal()

  return (
    <div className="home-page-root page-transition">
      {/* 1. Hero section */}
      <Hero />

      {/* 2. Short salon introduction */}
      <HomeIntro />

      {/* 3. Featured services */}
      <FeaturedServices />

      {/* 4. Salon photography section */}
      <SalonPhotoReel />

      {/* 5. Appointment and contact section */}
      <HomeContactCTA />
    </div>
  )
}
