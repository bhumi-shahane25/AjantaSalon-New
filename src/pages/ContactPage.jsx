import { useScrollReveal } from '../hooks/useScrollReveal'
import AppointmentForm from '../components/AppointmentForm'
import LocationSection from '../components/LocationSection'

export default function ContactPage() {
  useScrollReveal()

  return (
    <div className="contact-page-root page-transition">
      <div className="subpage-mobile-window" aria-hidden="true" />

      {/* Subpage Editorial Banner (#EDC9BD Peach) */}
      <section className="subpage-editorial-banner">
        <div className="ss-inner">
          <span className="section-eyebrow">RESERVATIONS &amp; VISITS</span>
          <h1 className="subpage-title">
            Visit Us or Book an Appointment
          </h1>
          <p className="subpage-subtitle">
            Speak directly with our team, reserve an appointment slot, or find directions to our Sharanpur Road salon in Nashik.
          </p>
        </div>
      </section>

      {/* Appointment Form (#FBF0EC Warm Ivory) */}
      <AppointmentForm />

      {/* Studio Location & Map (#EDC9BD Peach) */}
      <LocationSection />
    </div>
  )
}
