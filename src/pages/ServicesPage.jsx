import { useScrollReveal } from '../hooks/useScrollReveal'
import Services from '../components/Services'
import HairColourShowcase from '../components/HairColourShowcase'
import SignatureSection from '../components/SignatureSection'

export default function ServicesPage() {
  useScrollReveal()

  return (
    <div className="services-page-root page-transition">
      <div className="subpage-mobile-window" aria-hidden="true" />

      {/* Subpage Editorial Banner (#EDC9BD Peach) */}
      <section className="subpage-editorial-banner">
        <div className="ss-inner">
          <span className="section-eyebrow">HAIR, SKIN &amp; GROOMING</span>
          <h1 className="subpage-title">
            Salon Services
          </h1>
          <p className="subpage-subtitle">
            Tailored haircuts, hair colour, restorative spas, facial care, and bridal artistry performed with authentic salon formulations.
          </p>
        </div>
      </section>

      {/* Main Tabbed Services Section (#EDC9BD) */}
      <Services />

      {/* Signature Bridal Styling Showcase (#F3F8FB Ice Mist) */}
      <SignatureSection />

      {/* Product Standards & Gift Vouchers (#1B4D4A Teal) */}
      <HairColourShowcase />
    </div>
  )
}
