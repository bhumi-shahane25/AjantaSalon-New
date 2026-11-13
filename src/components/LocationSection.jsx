import { MapPin, Navigation, Clock, Building, ExternalLink } from 'lucide-react'
import { salonData } from '../data/salonData'
import './LocationSection.css'

export default function LocationSection() {
  const { primaryAddress, landmarks, googleMapsUrl, scheduleNote } = salonData.location
  const { primaryPhoneDisplay, primaryPhoneTel } = salonData.contact

  return (
    <section className="ss-location-section" aria-label="Salon Location and Studio Map">
      <div className="container">
        <div className="ss-location-grid">
          {/* Address Details */}
          <div className="ss-location-card">
            <span className="section-eyebrow">DIRECTIONS & LOCALITY</span>
            <h2 className="location-heading">
              Sharanpur Road <span className="italic">Studio</span>
            </h2>
            <p className="location-address-lead">{primaryAddress}</p>

            <div className="landmarks-block">
              <span className="landmarks-title">KEY LANDMARKS:</span>
              <ul className="landmarks-list">
                {landmarks.map((l, idx) => (
                  <li key={idx}>
                    <MapPin size={13} className="landmark-pin" />
                    <span>{l}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="location-notes">
              <Clock size={15} className="notes-icon" />
              <p>{scheduleNote}</p>
            </div>

            <div className="location-cta-row">
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <Navigation size={14} />
                <span>Open in Google Maps</span>
              </a>
              <a href={`tel:${primaryPhoneTel}`} className="btn btn-secondary">
                <span>Call {primaryPhoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Interactive Google Map Embed */}
          <div className="ss-map-frame-wrap">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14997.518883584742!2d73.7661555!3d20.0028292!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bddebb6e42be81b%3A0xc3c5452f1e67049e!2sSharanpur%20Rd%2C%20Nashik%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              title="Ajanta's Salon for He & She Sharanpur Road Nashik Map"
              className="ss-map-iframe"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
