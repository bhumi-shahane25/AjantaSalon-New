import { salonData } from '../data/salonData'
import { useScrollReveal } from '../hooks/useScrollReveal'
import AppointmentForm from '../components/AppointmentForm'
import LocationSection from '../components/LocationSection'

export default function ContactPage() {
  const { name } = salonData.brand

  useScrollReveal()

  return (
    <div className="contact-page-root page-transition">
      {/* Subpage Editorial Banner */}
      <section className="subpage-editorial-banner">
        <div className="container">
          <span className="section-eyebrow">RESERVATIONS & VISITS</span>
          <h1 className="subpage-title">
            Connect & <span className="italic">Book a Visit</span>
          </h1>
          <p className="subpage-subtitle">
            Speak directly with our team, reserve an appointment slot, or find directions to our Sharanpur Road salon in Nashik.
          </p>
        </div>
      </section>

      {/* Appointment Form */}
      <AppointmentForm />

      {/* Studio Location & Map */}
      <LocationSection />
    </div>
  )
}
