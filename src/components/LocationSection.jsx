import { Navigation, Clock } from 'lucide-react'
import { salonData } from '../data/salonData'
import './LocationSection.css'

export default function LocationSection() {
  const { primaryAddress, landmarks, googleMapsUrl, googleMapsEmbedUrl, scheduleNote } =
    salonData.location
  const { primaryPhoneDisplay, primaryPhoneTel } = salonData.contact

  return (
    <section className="ss-location-section" aria-label="Salon Location and Studio Map">
      <div className="ss-inner">
        <div className="ss-location-stack">
          <div className="ss-location-card reveal">
            <span className="section-eyebrow">DIRECTIONS &amp; LOCATION</span>
            <h2 className="location-heading">Sharanpur Road Salon</h2>
            <p className="location-address-lead">{primaryAddress}</p>

            <div className="landmarks-block">
              <span className="landmarks-title">KEY LANDMARKS</span>
              <ul className="landmarks-list">
                {landmarks.map((l, idx) => (
                  <li key={idx}>{l}</li>
                ))}
              </ul>
            </div>

            <div className="location-notes">
              <Clock size={15} className="notes-icon" aria-hidden="true" />
              <p>{scheduleNote}</p>
            </div>

            <div className="location-cta-row">
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <Navigation size={13} aria-hidden="true" />
                <span>Open in Google Maps</span>
              </a>
              <a href={`tel:${primaryPhoneTel}`} className="btn btn-secondary">
                <span>Call {primaryPhoneDisplay}</span>
              </a>
            </div>
          </div>

          <div className="ss-map-frame-wrap reveal reveal-delay-1">
            <iframe
              src={googleMapsEmbedUrl}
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
