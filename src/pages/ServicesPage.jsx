import { salonData } from '../data/salonData'
import { useScrollReveal } from '../hooks/useScrollReveal'
import Services from '../components/Services'
import HairColourShowcase from '../components/HairColourShowcase'
import SignatureSection from '../components/SignatureSection'
import Academy from '../components/Academy'

export default function ServicesPage() {
  const { name } = salonData.brand

  useScrollReveal()

  return (
    <div className="services-page-root page-transition">
      {/* Subpage Editorial Banner */}
      <section className="subpage-editorial-banner">
        <div className="container">
          <span className="section-eyebrow">UNISEX SERVICES & RITUALS</span>
          <h1 className="subpage-title">
            Our Treatments & <span className="italic">Services</span>
          </h1>
          <p className="subpage-subtitle">
            Tailored hair styling, restorative scalp chemistry, facial care, and bridal artistry performed with authentic salon formulations.
          </p>
        </div>
      </section>

      {/* Main Tabbed Services Section */}
      <Services />

      {/* Signature Bridal Styling Showcase */}
      <SignatureSection />

      {/* Product Standards & Gift Vouchers (Teal Atelier section) */}
      <HairColourShowcase />

      {/* Academy Section */}
      <Academy />
    </div>
  )
}
