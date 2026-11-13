import { useScrollReveal } from '../hooks/useScrollReveal'
import Hero from '../components/Hero'
import About from '../components/About'
import Services from '../components/Services'
import SignatureSection from '../components/SignatureSection'
import HairColourShowcase from '../components/HairColourShowcase'
import Academy from '../components/Academy'
import LocationSection from '../components/LocationSection'
import AppointmentForm from '../components/AppointmentForm'
import './HomePage.css'

export default function HomePage() {
  useScrollReveal()

  return (
    <div className="home-page-root page-transition">
      {/* 1. Hero Section with genuine salon interior photograph */}
      <Hero />

      {/* 2. About section with lead statement, full-width salon interior gallery reel & heritage quote */}
      <About />

      {/* 3. Treatments & Services tabbed section */}
      <Services />

      {/* 4. Signature Bridal Showcase */}
      <SignatureSection />

      {/* 5. Authentic Salon Formulations & Gift Voucher (ss.art4web.co cosmetics & voucher section) */}
      <HairColourShowcase />

      {/* 6. Beauty Academy Courses */}
      <Academy />

      {/* 7. Appointment Booking Section */}
      <AppointmentForm />

      {/* 8. Studio Location & Google Maps */}
      <LocationSection />
    </div>
  )
}
